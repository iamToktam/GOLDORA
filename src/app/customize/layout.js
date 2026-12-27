import { CustomizationProvider } from "@/components/customization/CustomizationProvider";

export default function CustomizeLayout({ children }) {
  return <CustomizationProvider>{children}</CustomizationProvider>;
}
