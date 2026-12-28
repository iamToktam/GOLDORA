export function normalizePath(pathname) {
  return pathname?.replace(/\/+$/, "") || "/";
}

export function isCurrentPath(pathname, href) {
  const path = normalizePath(pathname);
  if (href === "/") return path === "/";
  if (href === "/collection") {
    return (
      path === "/collection" ||
      path.startsWith("/collection/") ||
      path.startsWith("/product/")
    );
  }
  return path === href || path.startsWith(`${href}/`);
}
