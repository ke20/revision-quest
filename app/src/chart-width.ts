// La largeur d'un graphique SVG dessiné au pixel près : celle de son conteneur, suivie quand elle change (rotation
// d'un téléphone, fenêtre redimensionnée).
import { onBeforeUnmount, onMounted, ref, type Ref } from "vue";

/** Le conteneur à mesurer (`ref="box"`) et sa largeur en pixels (au moins `min`). */
export function useChartWidth(min = 260, initial = 600): { box: Ref<HTMLElement | null>; width: Ref<number> } {
  const box = ref<HTMLElement | null>(null);
  const width = ref(initial);
  let observer: ResizeObserver | null = null;
  onMounted(() => {
    if (!box.value) return;
    width.value = Math.max(min, Math.round(box.value.clientWidth));
    observer = new ResizeObserver(([entry]) => { if (entry) width.value = Math.max(min, Math.round(entry.contentRect.width)); });
    observer.observe(box.value);
  });
  onBeforeUnmount(() => observer?.disconnect());
  return { box, width };
}
