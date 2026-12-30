import { useEffect } from "react";
import { useLocation } from "react-router";
import { observer } from "mobx-react-lite";
import { rootStore } from "@/app/stores/root.store";
import { WarningAlert } from "./WarningAlert";

/**
 * The message box at the top of a page's main content, shown when an action
 * such as changing a password leaves a message for the user. The message is
 * cleared by the next navigation once it has been seen.
 */
export const PageMessage = observer(function PageMessage() {
	const store = rootStore.messageStore;
	const { key } = useLocation();

	useEffect(() => {
		store.pageChanged(key);
	}, [store, key]);

	const message = store.visible;
	if (!message) return null;

	return (
		<WarningAlert variant={message.level} title={message.title}>
			<p>{message.text}</p>
		</WarningAlert>
	);
});
