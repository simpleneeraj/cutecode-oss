import { DirectionProvider } from "@base-ui/react/direction-provider";
import { Slider } from "@cutecode/ui/components/slider";

export function SliderRtl() {
  return (
    <DirectionProvider direction="rtl">
      <div dir="rtl">
        <Slider aria-label="Volume" defaultValue={30} />
      </div>
    </DirectionProvider>
  );
}
