import type {
  ArtifactCardData,
  EventPreview,
  FeaturedStat,
  HeritageLocation,
  NavItem,
  StoryPreview,
  TourPreview,
} from "@/types";

export const siteConfig = {
  name: "Bảo tàng số Làng Chài",
  description:
    "Nền tảng bảo tàng số cinematic tái hiện ký ức, không gian và di sản làng chài Việt Nam bằng bản đồ 3D Cesium, hiện vật số và tour ảo 360.",
};

export const navItems: NavItem[] = [
  { title: "Trang chủ", href: "/" },
  { title: "Bản đồ 3D", href: "/ban-do-3d" },
  { title: "Hiện vật", href: "/hien-vat" },
  { title: "Tour 360", href: "/tham-quan-ao" },
  { title: "Câu chuyện", href: "/cau-chuyen" },
  { title: "Sự kiện", href: "/su-kien" },
  { title: "Thư viện", href: "/thu-vien" },
  { title: "Kết nối", href: "/gop-y" },
];

export const featuredStats: FeaturedStat[] = [
  {
    label: "Điểm di sản số hoá",
    value: "12+",
    description: "Không gian làng chài, miếu, bến thuyền và tuyến sinh hoạt biển.",
  },
  {
    label: "Hiện vật 3D",
    value: "48",
    description: "Mô hình ngư cụ, thuyền gỗ, đồ nghi lễ và vật dụng thường nhật.",
  },
  {
    label: "Câu chuyện ký ức",
    value: "30",
    description: "Nhân vật, hồi ức, nghề biển và những mùa gió đặc trưng.",
  },
];

export const featuredArtifacts: ArtifactCardData[] = [
  {
    id: 1,
    title: "Thuyền nan vượt sóng",
    slug: "thuyen-nan-vuot-song",
    description: "Biểu tượng của sức bền và trí khôn biển cả trong đời sống ngư dân miền Trung.",
    type: "Phương tiện",
    era: "1900–1945",
    material: "Tre, nhựa thông",
    region: "Làng chài ven biển miền Trung",
    image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80",
    modelUrl: "/models/boat.glb",
  },
  {
    id: 2,
    title: "Đèn biển canh mùa cá",
    slug: "den-bien-canh-mua-ca",
    description: "Ánh sáng nhỏ dẫn nhịp trở về của những chuyến ra khơi đêm dài.",
    type: "Chiếu sáng",
    era: "1945–1975",
    material: "Đồng, kính",
    region: "Duyên hải Trung Bộ",
    image: "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1200&q=80",
    modelUrl: "/models/lamp.glb",
  },
  {
    id: 3,
    title: "Lưới vây truyền thống",
    slug: "luoi-vay-truyen-thong",
    description: "Kỹ nghệ đan lưới lưu truyền qua nhiều đời, gắn với lao động tập thể.",
    type: "Ngư cụ",
    era: "1975–1990",
    material: "Sợi đay, gỗ",
    region: "Đầm phá và cửa biển",
    image: "https://images.unsplash.com/photo-1513553404607-988d4c4e71fd?auto=format&fit=crop&w=1200&q=80",
    modelUrl: "/models/net.glb",
  },
];

export const heritageLocations: HeritageLocation[] = [
  {
    id: 1,
    name: "Bến thuyền cổ",
    slug: "ben-thuyen-co",
    lat: 16.4637,
    lng: 107.5909,
    altitude: 15,
    description: "Điểm neo đậu và giao thương, nơi lưu giữ nhịp biển mỗi bình minh.",
    category: "Bến thuyền",
    highlight: "Bình minh • Luồng ghe • Chợ cá sớm",
    period: "1900–1965",
    cameraHeight: 900,
  },
  {
    id: 2,
    name: "Miếu thờ Cá Ông",
    slug: "mieu-tho-ca-ong",
    lat: 16.465,
    lng: 107.5922,
    altitude: 18,
    description: "Không gian tín ngưỡng linh thiêng bảo trợ cộng đồng ngư dân.",
    category: "Tâm linh",
    highlight: "Lễ Cầu Ngư • Hát bả trạo • Tín ngưỡng biển",
    period: "1912–nay",
    cameraHeight: 750,
  },
  {
    id: 3,
    name: "Nhà truyền thống làng chài",
    slug: "nha-truyen-thong",
    lat: 16.4625,
    lng: 107.5894,
    altitude: 10,
    description: "Không gian trưng bày hiện vật, ảnh tư liệu và lời kể của cư dân bản địa.",
    category: "Trưng bày",
    highlight: "Hiện vật • Ảnh tư liệu • Audio ký ức",
    period: "1988–nay",
    cameraHeight: 650,
  },
];

export const tourPreviews: TourPreview[] = [
  {
    id: 1,
    title: "Toàn cảnh bến thuyền lúc bình minh",
    slug: "toan-canh-ben-thuyen",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    description: "Khởi hành từ bờ cát, lướt qua các mũi hotspot về tín ngưỡng, nghề biển và sinh hoạt chợ sớm.",
  },
  {
    id: 2,
    title: "Không gian miếu và lễ hội Cầu Ngư",
    slug: "khong-gian-mieu-cau-ngu",
    image: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1200&q=80",
    description: "Theo chân đoàn nghi lễ và trải nghiệm các lớp thông tin âm thanh, hình ảnh và câu chuyện cộng đồng.",
  },
];

export const storyPreviews: StoryPreview[] = [
  {
    id: 1,
    title: "Nhịp gió nồm và tiếng mái chèo",
    slug: "nhip-gio-nom-va-tieng-mai-cheo",
    excerpt: "Ký ức về mùa cá nam, về cách người làng đoán biển bằng mây và mùi gió.",
    year: "1908",
  },
  {
    id: 2,
    title: "Lời kể người giữ miếu",
    slug: "loi-ke-nguoi-giu-mieu",
    excerpt: "Một lát cắt về niềm tin, lễ thức và tính cộng đồng trong nghi lễ làng biển.",
    year: "1956",
  },
  {
    id: 3,
    title: "Khi bến cá lên đèn",
    slug: "khi-ben-ca-len-den",
    excerpt: "Chuyện chợ đêm, lao động nữ và nhịp buôn bán kết nối biển với phố.",
    year: "1988",
  },
];

export const eventPreviews: EventPreview[] = [
  {
    id: 1,
    title: "Lễ hội Cầu Ngư 2026",
    slug: "le-hoi-cau-ngu-2026",
    date: "12.08.2026",
    description: "Sự kiện tái hiện nghi lễ rước sắc, hát bả trạo và trình diễn di sản cộng đồng.",
  },
  {
    id: 2,
    title: "Workshop số hoá hiện vật dân gian",
    slug: "workshop-so-hoa-hien-vat",
    date: "24.09.2026",
    description: "Chia sẻ quy trình scan 3D, ghi âm ký ức và xây dựng kho tư liệu mở cho địa phương.",
  },
];
