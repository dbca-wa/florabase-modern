import { runInAction } from "mobx";
import { BaseStore } from "@/app/stores/base.store";
import { storage } from "@/shared/services/storage.service";
import { STORAGE_CONFIG } from "@/app/config/storage.config";

type Theme = "dark" | "light" | "system";
type Loader = "base" | "minimal";

interface UIStoreState {
	theme: Theme;
	isMobile: boolean;
	hamburgerMenuOpen: boolean;
	hamburgerMenuCollapsed: boolean;
	loading: boolean;
	error: string | null;
	initialised: boolean;
	dataViewMode: "grid" | "list";
	selectedLoader: Loader;
	windowWidth: number;
	windowHeight: number;
}

export class UIStore extends BaseStore<UIStoreState> {
	private readonly MOBILE_BREAKPOINT = 768; // Standard mobile breakpoint
	private readonly MOBILE_MAX_WIDTH = 767; // Anything 767px and below is mobile
	private resizeObserver?: ResizeObserver;

	constructor() {
		super({
			isMobile: window.innerWidth <= 767, // Initial mobile detection
			theme: "dark",
			hamburgerMenuOpen: false,
			hamburgerMenuCollapsed: false,
			loading: false,
			error: null,
			initialised: false,
			dataViewMode: "grid",
			selectedLoader: "minimal",
			windowWidth: window.innerWidth,
			windowHeight: window.innerHeight,
		});

		this.setupResizeListener();
	}

	private setupResizeListener() {
		this.resizeObserver = new ResizeObserver((entries) => {
			const entry = entries[0];
			if (entry) {
				const width = entry.contentRect.width;
				const height = entry.contentRect.height;

				runInAction(() => {
					this.state.windowWidth = width;
					this.state.windowHeight = height;
					this.state.isMobile = width <= this.MOBILE_MAX_WIDTH;
				});
			}
		});

		// Observe the document body
		this.resizeObserver.observe(document.body);

		// Fallback to window resize event
		window.addEventListener("resize", this.handleResize);
	}

	private handleResize = () => {
		runInAction(() => {
			this.state.windowWidth = window.innerWidth;
			this.state.windowHeight = window.innerHeight;
			this.state.isMobile = window.innerWidth <= this.MOBILE_MAX_WIDTH;
		});

		// Auto-close top menu on desktop
		if (!this.state.isMobile && this.state.hamburgerMenuOpen) {
			this.setHamburgerMenuOpen(false);
		}
	};

	public toggleDataViewMode = () => {
		runInAction(() => {
			this.state.dataViewMode =
				this.state.dataViewMode === "grid" ? "list" : "grid";
		});
	};

	get currentDataViewMode() {
		return this.state.dataViewMode;
	}

	// Mobile detection getters
	get isMobile() {
		return this.state.isMobile;
	}

	get isTablet() {
		return this.state.windowWidth > 767 && this.state.windowWidth <= 1024;
	}

	get isDesktop() {
		return this.state.windowWidth > 1024;
	}

	get windowDimensions() {
		return {
			width: this.state.windowWidth,
			height: this.state.windowHeight,
		};
	}

	async initialise(): Promise<void> {
		await this.executeAsync(
			async () => {
				this.initFromStorage();
				this.applyTheme();
				this.handleResize(); // Initial mobile detection

				runInAction(() => {
					this.state.initialised = true;
				});
			},
			"initialise_ui",
			{ silent: true }
		);
	}

	private initFromStorage() {
		try {
			// Use the new storage config keys
			const storedTheme = storage.getItem<Theme>(
				STORAGE_CONFIG.KEYS.THEME
			);
			if (storedTheme) {
				runInAction(() => {
					this.state.theme = storedTheme;
				});
			}

			// For now, keep the loader key until you add it to config
			const storedLoader = storage.getItem<Loader>("florabase_loader");
			if (storedLoader && ["minimal"].includes(storedLoader)) {
				runInAction(() => {
					this.state.selectedLoader = storedLoader;
				});
			}
		} catch (error) {
			console.log("Failed to initialise UI state from storage", {
				error,
			});
		}
	}

	setTheme = (newTheme: Theme) => {
		runInAction(() => {
			this.state.theme = newTheme;
		});

		storage.setTheme(newTheme);
		this.applyTheme();
		console.log("Theme changed", { theme: newTheme });
	};

	setLoader = (newLoader: Loader) => {
		runInAction(() => {
			this.state.selectedLoader = newLoader;
		});

		storage.setItem("florabase_loader", newLoader);
		console.log("Loader changed", { loader: newLoader });
	};

	applyTheme = () => {
		const root = window.document.documentElement;
		root.classList.remove("light", "dark");

		if (this.state.theme === "system") {
			const systemTheme = window.matchMedia(
				"(prefers-color-scheme: dark)"
			).matches
				? "dark"
				: "light";
			root.classList.add(systemTheme);
			return;
		}

		root.classList.add(this.state.theme);
	};

	setHamburgerMenuOpen = (open: boolean) => {
		// Don't allow top menu to open on desktop unless explicitly forced
		if (!this.state.isMobile && open) {
			console.log("TopMenu open prevented on desktop");
			return;
		}

		runInAction(() => {
			this.state.hamburgerMenuOpen = open;
		});
	};

	sethamburgerMenuCollapsed = (collapsed: boolean) => {
		runInAction(() => {
			this.state.hamburgerMenuCollapsed = collapsed;
		});
	};

	// Force topmenu open (for mobile menu overlay)
	forceHamburgerMenuOpen = (open: boolean) => {
		runInAction(() => {
			this.state.hamburgerMenuOpen = open;
		});
	};

	// Toggle topmenu with mobile awareness
	toggleHamburgerMenu = () => {
		if (this.state.isMobile) {
			this.forceHamburgerMenuOpen(!this.state.hamburgerMenuOpen);
		} else {
			this.setHamburgerMenuOpen(!this.state.hamburgerMenuOpen);
		}
	};

	// Getters
	get currentLoader() {
		return this.state.selectedLoader;
	}

	get currentTheme() {
		return this.state.theme;
	}

	get isHamburgerMenuOpen() {
		return this.state.hamburgerMenuOpen;
	}

	get isHamburgerMenuCollapsed() {
		return this.state.hamburgerMenuCollapsed;
	}

	reset() {
		runInAction(() => {
			this.state.theme = "light";
			this.state.hamburgerMenuOpen = false;
			this.state.hamburgerMenuCollapsed = false;
			this.state.loading = false;
			this.state.error = null;
			this.state.initialised = false;
			this.state.dataViewMode = "grid";
			this.state.selectedLoader = "minimal";
			// Keep current window dimensions
		});

		try {
			storage.removeItem(STORAGE_CONFIG.KEYS.THEME);
			storage.removeItem("florabase_loader");
		} catch (error) {
			console.log("Failed to clear UI storage", { error });
		}
	}

	async dispose() {
		// Clean up resize observer and event listener
		if (this.resizeObserver) {
			this.resizeObserver.disconnect();
		}
		window.removeEventListener("resize", this.handleResize);

		console.log("UI store disposed");
	}
}
