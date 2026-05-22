// prisma/seed.ts
import { PrismaClient, Role, EventType, MediaType, HotspotType } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Admin user
  await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      email: 'admin@example.com',
      password: 'password',
      role: Role.ADMIN,
    },
  });

  // Artifacts
  const artifacts = [
    {
      title: 'Mô hình thuyền gỗ truyền thống',
      slug: 'thuyen-go-truyen-thong',
      description: 'Mẫu thuyền gỗ cổ gắn bó với ngư dân làng chài trong nhiều thế hệ.',
      type: 'Phương tiện',
      era: 'Cuối thế kỷ XIX',
      material: 'Gỗ lim',
      region: 'Miền Trung',
      modelUrl: '/models/boat.glb',
      images: ['/images/artifacts/boat-1.jpg'],
      videos: [],
    },
    {
      title: 'Lưới đánh cá cổ',
      slug: 'luoi-danh-ca-co',
      description: 'Bộ lưới làm bằng sợi tự nhiên, minh chứng cho kỹ thuật đánh bắt truyền thống.',
      type: 'Dụng cụ',
      era: 'Đầu thế kỷ XX',
      material: 'Sợi thực vật',
      region: 'Miền Trung',
      modelUrl: '/models/net.glb',
      images: ['/images/artifacts/net-1.jpg'],
      videos: [],
    },
  ];

  for (const artifact of artifacts) {
    await prisma.artifact.upsert({
      where: { slug: artifact.slug },
      update: artifact,
      create: artifact,
    });
  }

  // Locations
  const locations = [
    {
      name: 'Bến thuyền cổ',
      slug: 'ben-thuyen-co',
      lat: 16.4637,
      lng: 107.5909,
      altitude: 15,
      description: 'Bến thuyền nơi neo đậu các thuyền chài xưa.',
    },
    {
      name: 'Miếu thờ Cá Ông',
      slug: 'mieu-tho-ca-ong',
      lat: 16.465,
      lng: 107.5922,
      altitude: 18,
      description: 'Không gian tâm linh gắn với tín ngưỡng ngư dân ven biển.',
    },
  ];

  for (const location of locations) {
    await prisma.location.upsert({
      where: { slug: location.slug },
      update: location,
      create: location,
    });
  }

  // Stories
  const stories = [
    {
      title: 'Nhịp sống làng chài qua mùa gió nồm',
      slug: 'nhip-song-lang-chai',
      content: 'Một câu chuyện dài về ký ức, nghề biển và sự gắn bó giữa con người với con nước.',
      audioUrl: null,
      timeline: [
        { year: '1900', title: 'Khởi dựng bến chài' },
        { year: '1950', title: 'Thời kỳ hưng thịnh của nghề biển' },
      ],
    },
  ];

  for (const story of stories) {
    await prisma.story.upsert({
      where: { slug: story.slug },
      update: story,
      create: story,
    });
  }

  // Event
  await prisma.event.upsert({
    where: { slug: 'le-hoi-cau-ngu-2026' },
    update: {},
    create: {
      title: 'Lễ hội Cầu Ngư 2026',
      slug: 'le-hoi-cau-ngu-2026',
      date: new Date('2026-08-12T19:00:00Z'),
      description: 'Sự kiện tái hiện nghi lễ đặc sắc của cộng đồng làng chài.',
      location: 'Quảng trường biển',
      type: EventType.EVENT,
    },
  });

  // Media
  await prisma.mediaItem.createMany({
    data: [
      { url: '/images/gallery/village-1.jpg', type: MediaType.IMAGE, tags: ['lang-chai', 'bien'] },
      { url: '/docs/bao-tang-so.pdf', type: MediaType.PDF, tags: ['tai-lieu'] },
    ],
    skipDuplicates: true,
  });

  // Tour + Scene + Hotspot demo
  const tour = await prisma.tour.upsert({
    where: { slug: 'tham-quan-ben-thuyen' },
    update: {},
    create: {
      title: 'Tham quan bến thuyền cổ',
      slug: 'tham-quan-ben-thuyen',
      coverImage: '/images/tours/cover-ben-thuyen.jpg',
    },
  });

  const scene = await prisma.scene.create({
    data: {
      tourId: tour.id,
      panoramaUrl: '/panoramas/ben-thuyen-360.jpg',
      title: 'Toàn cảnh bến thuyền',
    },
  });

  const artifact = await prisma.artifact.findFirst();
  if (artifact) {
    await prisma.hotspot.create({
      data: {
        sceneId: scene.id,
        pitch: 5,
        yaw: 120,
        type: HotspotType.ARTIFACT,
        targetArtifactId: artifact.id,
      },
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
