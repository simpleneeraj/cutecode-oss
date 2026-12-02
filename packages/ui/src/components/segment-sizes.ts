export enum SegmentSize {
  Small = "sm",
  Default = "default",
  Large = "lg",
}

export type SegmentSizeValue = `${SegmentSize}`;

export const segmentSizeClassNames = {
  [SegmentSize.Small]: "h-segment-small min-w-segment-small px-2",
  [SegmentSize.Default]: "h-segment-medium min-w-segment-medium px-2.5",
  [SegmentSize.Large]: "h-segment-large min-w-segment-large px-3",
};
