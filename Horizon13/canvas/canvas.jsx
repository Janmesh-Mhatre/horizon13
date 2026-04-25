/* Canvas root — composes all variants in a design canvas */
const { useEffect: useEffectC } = React;

function CanvasRoot() {
  return (
    <DesignCanvas title="Equilibrium · Variants">
      <DCSection id="start" title="01 — Start screen">
        <DCArtboard id="start-min" label="A · Centered minimal" width={460} height={460}>
          <window.VariantStartMinimal />
        </DCArtboard>
        <DCArtboard id="start-split" label="B · Editorial split" width={460} height={460}>
          <window.VariantStartLeft />
        </DCArtboard>
      </DCSection>

      <DCSection id="breath" title="02 — Breathing form">
        <DCArtboard id="breath-rings" label="A · Concentric rings (chosen)" width={460} height={460}>
          <window.VariantBreathRings />
        </DCArtboard>
        <DCArtboard id="breath-blob" label="B · Soft organic blob" width={460} height={460}>
          <window.VariantBreathBlob />
        </DCArtboard>
        <DCArtboard id="breath-petal" label="C · Petal mandala" width={460} height={460}>
          <window.VariantBreathSpiral />
        </DCArtboard>
      </DCSection>

      <DCSection id="mood" title="03 — Mood capture">
        <DCArtboard id="mood-grid" label="A · Filled gradient field (chosen)" width={460} height={460}>
          <window.VariantMoodGrid />
        </DCArtboard>
        <DCArtboard id="mood-stipple" label="B · Stippled grid" width={460} height={460}>
          <window.VariantMoodStippled />
        </DCArtboard>
        <DCArtboard id="mood-orbit" label="C · Polar orbital" width={460} height={460}>
          <window.VariantMoodOrbit />
        </DCArtboard>
      </DCSection>

      <DCSection id="insights" title="05 — Insights visualization">
        <DCArtboard id="ins-grid" label="A · Calendar heatmap" width={460} height={460}>
          <window.VariantInsightsGrid />
        </DCArtboard>
        <DCArtboard id="ins-ribbon" label="B · Bar ribbon" width={460} height={460}>
          <window.VariantInsightsRibbon />
        </DCArtboard>
      </DCSection>
    </DesignCanvas>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<CanvasRoot />);
