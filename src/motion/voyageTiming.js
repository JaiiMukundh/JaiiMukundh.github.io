export const DIVE_FRACTION = .415;
export const SAIL_END_FRACTION = .403;

// Piecewise continuous speed. The camera rig handles the ease at each end
// of a mechanical movement, so the travel clock never stalls at a cut.
export function voyageTiming(start, end, diveStart, diveEnd) {
  const span=diveEnd-diveStart;
  const marks=[
    [0,0], [diveStart,4850], [diveStart+span*.225,6850],
    [diveStart+span*.467,9100], [diveStart+span*.592,10200],
    [diveEnd,13100], [Math.max(end,diveEnd+1),14200]
  ];
  function interpolate(value, axis) {
    for(let i=1;i<marks.length;i++){
      const a=marks[i-1], b=marks[i];
      if(value>b[axis])continue;
      const part=Math.max(0,value-a[axis])/Math.max(.001,b[axis]-a[axis]);
      return a[1-axis]+(b[1-axis]-a[1-axis])*part;
    }
    return marks.at(-1)[1-axis];
  }
  const offset=interpolate(start,0);
  const duration=interpolate(end,0)-offset;
  return {duration,position:ms=>Math.min(end,interpolate(offset+ms,1))};
}
