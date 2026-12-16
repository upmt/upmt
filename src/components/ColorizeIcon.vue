<template>
  <DragElement
    type="color"
    :data="color ?? ''">
    <q-btn
      size="xs"
      dense flat round
      icon="colorize">
      <q-popup-proxy>
        <q-color
          :style="{width: '240px'}"
          no-header
          no-footer
          :palette="standardColorArray"
          default-view="palette"
          v-model="color"
          />
      </q-popup-proxy>
    </q-btn>
  </DragElement>
</template>

<script setup lang="ts">

  import DragElement from './DragElement.vue'

  const color = defineModel<string | null>()

  const standardColorArray = [
      "#980000", "#ff0000", "#ff9900", "#ffff00", "#00ff00", "#00ffff", "#4a86e8", "#0000ff", "#9900ff", "#ff00ff",
      "#e6b8af", "#f4cccc", "#fce5cd", "#fff2cc", "#d9ead3", "#d0e0e3", "#c9daf8", "#cfe2f3", "#d9d2e9", "#ead1dc",
      "#dd7e6b", "#ea9999", "#f9cb9c", "#ffe599", "#b6d7a8", "#a2c4c9", "#a4c2f4", "#9fc5e8", "#b4a7d6", "#d5a6bd",
      "#cc4125", "#e06666", "#f6b26b", "#ffd966", "#93c47d", "#76a5af", "#6d9eeb", "#6fa8dc", "#8e7cc3", "#c27ba0",
      "#a61c00", "#cc0000", "#e69138", "#f1c232", "#6aa84f", "#45818e", "#3c78d8", "#3d85c6", "#674ea7", "#a64d79",
      "#85200c", "#990000", "#b45f06", "#bf9000", "#38761d", "#134f5c", "#1155cc", "#0b5394", "#351c75", "#741b47",
      "#5b0f00", "#660000", "#783f04", "#7f6000", "#274e13", "#0c343d", "#1c4587", "#073763", "#20124d", "#4c1130",
      "#000000", "#434343", "#666666", "#999999", "#b7b7b7", "#cccccc", "#d9d9d9", "#efefef", "#f3f3f3", "#ffffff"
  ]
</script>

<style>
  .q-color-picker__cube  {
    width: 8% !important;
    height: 8% !important;
    border-radius: 50%;
    border: 1px solid #bbb;
    margin: 2px;
    position: relative;
  }
  .q-color-picker__cube:last-child  {
      border: 1px solid transparent;
  }
  .q-color-picker__cube:last-of-type::after  {
      content: "";
      position: absolute;
      inset: 0; /* Fills the entire div */
      background-color: red;
      /* The Polygon Points for an 'X' shape */
      clip-path: polygon(10% 0%, 0% 10%, 40% 50%, 0% 90%, 10% 100%, 50% 60%, 90% 100%, 100% 90%, 60% 50%, 100% 10%, 90% 0%, 50% 40%);
  }
  .q-color-picker__cube:hover  {
      transform: scale(1.1);
      transition: transform .3s ease-out;
  }
</style>
