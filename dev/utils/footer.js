class AppFooter extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
	<footer
		style="background: #f5f5f5; border-top: 2px solid #ddd; padding: 20px; text-align: center; margin-top: 50px;">
		<div style="max-width: 600px; margin: 0 auto;">
			<h3 style="color: #333; margin-bottom: 10px;">Credits</h3>
			<p style="font-size: 16px; color: #666; margin: 10px 0;">
				<strong>Created by:</strong> Ung MDKKU50
			</p>
			<p style="font-size: 14px; color: #666; margin: 10px 0;">
				<strong>&#128241; This app works both online and offline</strong> - Save to your home screen for
				quick
				access
			</p>
			<p style="font-size: 14px; color: #999; margin: 5px 0;">
				<strong>&#9888; Disclaimer:</strong> Use at your own risk
			</p>
			<p style="font-size: 11px; color: #bbb; margin: 10px 0 0 0; font-style: italic;">
				Originally created for personal use - bugs may exist. Use the Settings tab to report issues.
			</p>
		</div>
	</footer>
    `;
    }
}
customElements.define('app-footer', AppFooter);