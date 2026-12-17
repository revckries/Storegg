import { useMemo } from "react";
import { useWindowDimensions } from "react-native";

export interface ResponsiveMetrics {
  width: number;
  height: number;
  isLandscape: boolean;
  isSmallPhone: boolean;
  isPhone: boolean;
  isTablet: boolean;
  isLargeTablet: boolean;
  horizontalPadding: number;
  contentMaxWidth: number;
  effectiveContentWidth: number;
  gridColumns: number;
  ownedColumns: number;
  cardGap: number;
  eggSize: number;
  scaleFont: (size: number) => number;
  getColumnCardWidth: (columns: number) => number;
}

export function useResponsive(): ResponsiveMetrics {
  const { width, height } = useWindowDimensions();

  return useMemo(() => {
    const isLandscape = width > height;
    const isSmallPhone = width < 360;
    const isPhone = width < 768;
    const isTablet = width >= 768;
    const isLargeTablet = width >= 1024;

    const horizontalPadding = isTablet ? 24 : isSmallPhone ? 12 : 16;
    const contentMaxWidth = isLargeTablet ? 1120 : isTablet ? 860 : width;
    const effectiveContentWidth = Math.min(width, contentMaxWidth);

    const gridColumns =
      width >= 1024 ? 4 : width >= 768 ? 3 : width >= 540 ? 3 : 2;
    const ownedColumns = isTablet ? 2 : 1;
    const cardGap = isTablet ? 16 : 12;

    const eggSize = Math.round(
      Math.min(Math.max(Math.min(width, height) * 0.36, 130), 210)
    );

    const fontFactor = isTablet ? 1.08 : isSmallPhone ? 0.9 : 1;
    const scaleFont = (size: number) => Math.round(size * fontFactor);

    const getColumnCardWidth = (columns: number) => {
      const safeColumns = Math.max(1, columns);
      const innerWidth = effectiveContentWidth - horizontalPadding * 2;
      const totalGaps = cardGap * (safeColumns - 1);
      return Math.floor((innerWidth - totalGaps) / safeColumns);
    };

    return {
      width,
      height,
      isLandscape,
      isSmallPhone,
      isPhone,
      isTablet,
      isLargeTablet,
      horizontalPadding,
      contentMaxWidth,
      effectiveContentWidth,
      gridColumns,
      ownedColumns,
      cardGap,
      eggSize,
      scaleFont,
      getColumnCardWidth,
    };
  }, [width, height]);
}
