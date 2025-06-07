import { BaseLayout } from "@layouts/BaseLayout";
import "@styles/globals.sass";

export const metadata = {
	title: "Vitachronicle",
	description: "Citachronicle",
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="en">
			<body suppressHydrationWarning>
				<BaseLayout>{children}</BaseLayout>
			</body>
		</html>
	);
}
