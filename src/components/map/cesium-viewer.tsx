"use client";

import { useEffect, useMemo, useRef } from "react";
import type { Viewer } from "cesium";

import type { HeritageLocation } from "@/types";

let cesiumPromise: Promise<typeof import("cesium")> | null = null;

async function loadCesium() {
  (globalThis as typeof globalThis & { CESIUM_BASE_URL: string }).CESIUM_BASE_URL = "/cesium";

  if (!cesiumPromise) {
    cesiumPromise = import("cesium");
  }

  return cesiumPromise;
}

export function CesiumViewer({
  locations,
  activeLocation,
  onSelectLocation,
}: {
  locations: HeritageLocation[];
  activeLocation: HeritageLocation | null;
  onSelectLocation: (location: HeritageLocation) => void;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const viewerRef = useRef<Viewer | null>(null);

  const activeSlug = useMemo(() => activeLocation?.slug ?? null, [activeLocation]);

  useEffect(() => {
    let disposed = false;

    async function initViewer() {
      if (!containerRef.current || viewerRef.current) {
        return;
      }

      const Cesium = await loadCesium();
      if (disposed || !containerRef.current) {
        return;
      }

      Cesium.Ion.defaultAccessToken = process.env.NEXT_PUBLIC_CESIUM_ION_TOKEN ?? "";

      const viewer = new Cesium.Viewer(containerRef.current, {
        animation: false,
        baseLayerPicker: false,
        fullscreenButton: false,
        geocoder: false,
        homeButton: false,
        infoBox: false,
        navigationHelpButton: false,
        sceneModePicker: false,
        selectionIndicator: false,
        timeline: false,
        shouldAnimate: true,
        terrain: Cesium.Terrain.fromWorldTerrain(),
      });

      viewer.scene.globe.depthTestAgainstTerrain = false;
      if (viewer.scene.skyAtmosphere) {
        viewer.scene.skyAtmosphere.show = true;
      }
      viewer.scene.globe.enableLighting = true;
      (viewer.cesiumWidget.creditContainer as HTMLElement).style.display = "none";

      locations.forEach((location) => {
        viewer.entities.add({
          id: location.slug,
          name: location.name,
          position: Cesium.Cartesian3.fromDegrees(
            location.lng,
            location.lat,
            location.altitude ?? 0,
          ),
          point: {
            pixelSize: 14,
            color: Cesium.Color.fromCssColorString("#f5c96c"),
            outlineColor: Cesium.Color.fromCssColorString("#082033"),
            outlineWidth: 3,
            disableDepthTestDistance: Number.POSITIVE_INFINITY,
          },
          label: {
            text: location.name,
            font: '600 14px sans-serif',
            fillColor: Cesium.Color.WHITE,
            showBackground: true,
            backgroundColor: Cesium.Color.fromCssColorString("rgba(4, 9, 16, 0.72)"),
            pixelOffset: new Cesium.Cartesian2(0, -24),
            disableDepthTestDistance: Number.POSITIVE_INFINITY,
          },
        });
      });

      const handler = new Cesium.ScreenSpaceEventHandler(viewer.scene.canvas);
      handler.setInputAction((event: { position: import("cesium").Cartesian2 }) => {
        const picked = viewer.scene.pick(event.position);
        if (
          Cesium.defined(picked) &&
          picked &&
          typeof picked === "object" &&
          "id" in picked &&
          picked.id &&
          typeof picked.id === "object" &&
          "id" in picked.id
        ) {
          const slug = String(picked.id.id);
          const location = locations.find((item) => item.slug === slug);
          if (location) {
            onSelectLocation(location);
          }
        }
      }, Cesium.ScreenSpaceEventType.LEFT_CLICK);

      viewerRef.current = viewer;

      const firstLocation = activeLocation ?? locations[0];
      if (firstLocation) {
        const destination = Cesium.Cartesian3.fromDegrees(
          firstLocation.lng,
          firstLocation.lat,
          firstLocation.cameraHeight ?? 1200,
        );

        viewer.camera.flyTo({
          destination,
          duration: 0,
        });
      }

      return () => {
        handler.destroy();
      };
    }

    const cleanupPromise = initViewer();

    return () => {
      disposed = true;
      void cleanupPromise;
      if (viewerRef.current) {
        viewerRef.current.destroy();
        viewerRef.current = null;
      }
    };
  }, [activeLocation, locations, onSelectLocation]);

  useEffect(() => {
    async function flyToLocation() {
      if (!viewerRef.current || !activeLocation) {
        return;
      }

      const Cesium = await loadCesium();
      const destination = Cesium.Cartesian3.fromDegrees(
        activeLocation.lng,
        activeLocation.lat,
        activeLocation.cameraHeight ?? 1200,
      );

      viewerRef.current.camera.flyTo({
        destination,
        duration: 1.8,
      });
    }

    void flyToLocation();
  }, [activeLocation]);

  useEffect(() => {
    async function updateEntityStyles() {
      if (!viewerRef.current) {
        return;
      }

      const Cesium = await loadCesium();
      locations.forEach((location) => {
        const entity = viewerRef.current?.entities.getById(location.slug);
        if (!entity?.point || !entity?.label) {
          return;
        }

        const isActive = location.slug === activeSlug;
        entity.point.pixelSize = new Cesium.ConstantProperty(isActive ? 18 : 14);
        entity.point.color = new Cesium.ConstantProperty(
          isActive
            ? Cesium.Color.fromCssColorString("#6ed8ff")
            : Cesium.Color.fromCssColorString("#f5c96c"),
        );
        entity.label.scale = new Cesium.ConstantProperty(isActive ? 1.05 : 0.92);
      });
    }

    void updateEntityStyles();
  }, [activeSlug, locations]);

  return (
    <div className="relative h-full min-h-[480px] w-full overflow-hidden bg-[#020814]">
      <div ref={containerRef} className="h-full w-full" id="cesium-globe-canvas" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-[linear-gradient(180deg,rgba(4,9,16,0.82),transparent)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-[linear-gradient(0deg,rgba(4,9,16,0.92),transparent)]" />
    </div>
  );
}
