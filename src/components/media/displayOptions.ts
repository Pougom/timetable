export interface DisplayOption {
  value: string;
  label: string;
  width: number;
  height: number;
}

const displayOptions: {
  [key in "fullscreen" | "bottom" | "right"]: DisplayOption;
} = {
  fullscreen: {
    value: "fullscreen",
    label: "Fullscreen (16:9)",
    width: 1920,
    height: 1080,
  },
  bottom: {
    value: "bottom",
    label: "Bottom (6:1)",
    width: 1920,
    height: 320,
  },
  right: {
    value: "right",
    label: "Right (1:2)",
    width: 540,
    height: 1080,
  },
};

Object.freeze(displayOptions);

export default displayOptions;
