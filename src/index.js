import "./style.scss";

const SUN_BG = "url('./images/summer-bg.jpg')";
const RAIN_BG = "url('./images/rainy-bg.jpg')";
const WINTER_BG = "url('./images/winter-bg.jpg')";

const SUN = "./icons/sun.svg";
const RAIN = "./icons/cloud-rain.svg";
const WINTER = "./icons/cloud-snow.svg";

const SUN_SOUND = "./sounds/summer.mp3";
const RAIN_SOUND = "./sounds/rain.mp3";
const WINTER_SOUND = "./sounds/winter.mp3";

const DEFAULT_VOLUME = 0.5;

class WeatherSoundsApp {
  constructor() {
    this.buttons = {};
    this.sounds = {};
    this.currentSound = null;

    this.backgrounds = {
      rain: RAIN_BG,
      summer: SUN_BG,
      winter: WINTER_BG,
    };

    this.icons = [
      { id: "rain", src: RAIN, alt: "Rain" },
      { id: "summer", src: SUN, alt: "Summer" },
      { id: "winter", src: WINTER, alt: "Winter" },
    ];

    this.soundsData = {
      rain: RAIN_SOUND,
      summer: SUN_SOUND,
      winter: WINTER_SOUND,
    };

    this.container = this.createContainer();
    this.volumeControl = this.createVolumeControl();
    this.initializeSounds();

    for (const key in this.sounds) {
      if (Object.prototype.hasOwnProperty.call(this.sounds, key)) {
        this.sounds[key].volume = DEFAULT_VOLUME;
      }
    }

    this.changeBackground("summer");
    this.initEventListeners();
  }

  createContainer() {
    const container = document.createElement("div");
    container.className = "container";

    const buttonContainer = this.createButtonContainer();
    container.appendChild(buttonContainer);

    document.body.appendChild(container);
    return container;
  }

  createButtonContainer() {
    const buttonContainer = document.createElement("div");
    buttonContainer.id = "buttons";
    buttonContainer.className = "button-container";

    this.icons.forEach(({ id, src, alt }) => {
      const button = this.createButton(id, src, alt);
      buttonContainer.appendChild(button);
      this.buttons[id] = button;
    });

    return buttonContainer;
  }

  createButton(id, src, alt) {
    const button = document.createElement("button");
    button.id = id;
    button.className = "icon-button";

    const background = this.backgrounds[id];
    if (background) {
      button.style.background = `${background} no-repeat center center`;
      button.style.backgroundSize = "cover";
    }

    const img = document.createElement("img");
    img.src = src;
    img.alt = alt;

    button.appendChild(img);
    return button;
  }

  createVolumeControl() {
    const volumeContainer = document.createElement("div");
    volumeContainer.className = "volume-container";

    const volumeSlider = document.createElement("input");
    volumeSlider.type = "range";
    volumeSlider.id = "volume";
    volumeSlider.className = "volume-slider";
    volumeSlider.min = "0";
    volumeSlider.max = "1";
    volumeSlider.step = "0.01";
    volumeSlider.value = "0.5";

    volumeContainer.appendChild(volumeSlider);
    this.container.appendChild(volumeContainer);
    return volumeSlider;
  }

  initializeSounds() {
    for (const key in this.soundsData) {
      if (Object.prototype.hasOwnProperty.call(this.soundsData, key)) {
        this.sounds[key] = new Audio(this.soundsData[key]);
      }
    }
  }

  initEventListeners() {
    Object.keys(this.buttons).forEach((soundKey) => {
      this.buttons[soundKey].addEventListener("click", () =>
        this.toggleSoundAndBackground(soundKey)
      );
    });

    this.volumeControl.addEventListener("input", () => {
      const volume = parseFloat(this.volumeControl.value);
      if (this.currentSound) {
        this.currentSound.volume = volume;
      }
    });
  }

  toggleSoundAndBackground(soundKey) {
    const selectedSound = this.sounds[soundKey];
    this.changeBackground(soundKey);

    if (this.currentSound && this.currentSound !== selectedSound) {
      this.currentSound.pause();
      this.currentSound.currentTime = 0;
    }

    if (this.currentSound === selectedSound && !this.currentSound.paused) {
      this.currentSound.pause();
    } else {
      selectedSound.volume = parseFloat(this.volumeControl.value);
      selectedSound.play();
      this.currentSound = selectedSound;
    }
  }

  changeBackground(soundKey) {
    const background = this.backgrounds[soundKey];
    if (background) {
      document.body.style.background = `${background} no-repeat center center fixed`;
      document.body.style.backgroundSize = "cover";
    }
  }
}

new WeatherSoundsApp();
