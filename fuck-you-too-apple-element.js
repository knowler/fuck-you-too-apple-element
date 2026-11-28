class FuckYouTooAppleElement extends HTMLElement {
	connectedCallback() {
		this.popover = "manual";
		this.inert = true;
		this.style.opacity = 0;
		this.showPopover();
	}

	disconnectedCallback() {
		if (this.matches(":popover-open")) this.hidePopover();
	}
}

customElements.define("fuck-you-too-apple", FuckYouTooAppleElement);
