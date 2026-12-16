import { Suspense, type ReactNode } from "react";
import Link from "next/link";
import { StoryRouteShell } from "@/components/wrapped/story-route-shell";
import { getWrappedPath } from "@/lib/routes";

type UserLayoutProps = {
  children: ReactNode;
  modal: ReactNode;
  params: Promise<{ usuario: string }>;
};

async function StoryRouteNavigation({
  params,
}: Pick<UserLayoutProps, "params">) {
  const { usuario } = await params;

  return (
    <nav aria-label="Navegação do Wrapped" className="story-route-nav">
      <Link href={getWrappedPath(usuario)}>← Capa</Link>
      <span>Dados fictícios · 5 histórias</span>
    </nav>
  );
}

export default function UserLayout({
  children,
  modal,
  params,
}: UserLayoutProps) {
  return (
    <>
      <Suspense fallback={children}>
        <StoryRouteShell
          navigation={
            <Suspense
              fallback={
                <nav
                  aria-hidden="true"
                  className="story-route-nav"
                />
              }
            >
              <StoryRouteNavigation params={params} />
            </Suspense>
          }
        >
          {children}
        </StoryRouteShell>
      </Suspense>
      {modal}
    </>
  );
}
