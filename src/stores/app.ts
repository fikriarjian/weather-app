import { defineStore } from "pinia";
import { ref } from "vue";

export const useAppStore = defineStore("app", () => {
  const isShowMainLoader = ref(false);
  const temperatureUnit = ref<"celsius" | "fahrenheit">("celsius");
  const windUnit = ref<"kmh" | "mph">("kmh");
  const precipitationUnit = ref<"mm" | "in">("mm");
  const selectedLocation = ref({
    name: "Jakarta",
    admin1: "" as string | undefined,
    country: "Indonesia" as string | undefined,
    latitude: -6.2,
    longitude: 106.816666,
  });

  const getLocations = (): Promise<boolean> =>
    new Promise((resolve) => {
      if (!navigator.geolocation) {
        resolve(false);
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          selectedLocation.value = {
            name: "My location",
            admin1: undefined,
            country: undefined,
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          };
          resolve(true);
        },
        () => resolve(false),
      );
    });

  const showLoader = () => {
    isShowMainLoader.value = true;
  };

  const hideLoader = () => {
    isShowMainLoader.value = false;
  };

  return {
    isShowMainLoader,
    temperatureUnit,
    windUnit,
    precipitationUnit,
    selectedLocation,
    getLocations,
    showLoader,
    hideLoader,
  };
});
