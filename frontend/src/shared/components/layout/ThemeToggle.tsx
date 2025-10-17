import { observer } from "mobx-react-lite";
import { Button } from "../ui";
import { useUIStore } from "@/app/providers/store.provider";
import { Moon, Sun } from "lucide-react";

const ThemeToggle = observer(() => {
	const uiStore = useUIStore();

	const handleThemeToggle = () => {
		// Toggle between light and dark (skip system for simplicity)
		const newTheme = uiStore.currentTheme === "dark" ? "light" : "dark";
		uiStore.setTheme(newTheme);
	};

	const isDarkMode =
		uiStore.currentTheme === "dark" ||
		(uiStore.currentTheme === "system" &&
			window.matchMedia("(prefers-color-scheme: dark)").matches);

	return (
		<Button
			variant="ghost"
			size="icon"
			className="sidebar-utility-button"
			onClick={handleThemeToggle}
		>
			{isDarkMode ? (
				<Sun className="size-5" />
			) : (
				<Moon className="size-5" />
			)}
		</Button>
	);
});

export default ThemeToggle;
