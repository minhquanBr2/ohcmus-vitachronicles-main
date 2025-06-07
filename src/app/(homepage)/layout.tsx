import { HomepageProvider } from "@contexts";
import { HomepageLayout as Layout } from "@layouts";


export default function HomepageLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<HomepageProvider>
			<Layout>{children}</Layout>
		</HomepageProvider>
	);
}
