import popular from "@/imports/PulseDevices/popular-screens.webp";
import { TabletFrame, Screen } from "./DeviceFrame";
import { Enlargeable } from "./Enlargeable";

/**
 * "See which screens players play the most" — the original Popular Screens
 * screenshot (1446 × 1087, unaltered) shown whole in the shared premium tablet
 * frame, graphite finish for the dark section, with a soft purple glow.
 * `width` = outer width of the device. Desktop: click to enlarge.
 */
const RATIO = 1087 / 1446;

function Device({ width }: { width: number }) {
  const screenW = width / 1.0604;
  return (
    <div style={{ filter: `drop-shadow(0 ${width * 0.03}px ${width * 0.07}px rgba(136,36,143,0.32))` }}>
      <TabletFrame screenW={screenW} screenH={screenW * RATIO} finish="graphite" shadow={false}>
        <Screen src={popular} alt="Pulse Popular Screens: the most played game screens with views, users, time and conversion" />
      </TabletFrame>
    </div>
  );
}

export function PopularScreensDevice({ width }: { width: number }) {
  return (
    <Enlargeable label="Pulse Popular Screens" render={(w) => <Device width={w} />}>
      <Device width={width} />
    </Enlargeable>
  );
}
