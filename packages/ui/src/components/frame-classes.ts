export const frameClassNames = {
  tray: "relative flex flex-col edge bg-muted text-card-foreground shadow-rest squircle",
  panel: "relative edge bg-card text-card-foreground shadow-rest squircle",
  header: "relative grid auto-rows-min items-start gap-x-4 px-6 py-4",
  title: "self-center text-density-subheadline font-semibold",
  description: "self-center text-density-subheadline text-muted-foreground",
  footer: "px-6 py-4",
  fullBleedTable:
    "has-data-[slot=table-container]:overflow-clip *:data-[slot=table-container]:rounded-none *:data-[slot=table-container]:border-0 *:data-[slot=table-container]:border-border *:data-[slot=table-container]:shadow-none *:data-[slot=table-container]:not-first:border-t *:data-[slot=table-container]:not-last:border-b *:data-[slot=table-container]:**:data-[slot=table-head]:first:ps-6 *:data-[slot=table-container]:**:data-[slot=table-head]:last:pe-6 *:data-[slot=table-container]:**:data-[slot=table-cell]:first:ps-6 *:data-[slot=table-container]:**:data-[slot=table-cell]:last:pe-6",
};
