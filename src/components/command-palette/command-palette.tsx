"use client";

import { useTheme } from "next-themes";
import { Download, ExternalLink, Hash, MoonStar, Sparkles } from "lucide-react";
import { useCommandPalette } from "@/components/command-palette/command-palette-provider";
import { commandItems, type CommandItemData } from "@/data/commands";
import { siteConfig } from "@/data/site";
import { scrollToSection } from "@/lib/scroll";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";

const groupOrder: CommandItemData["group"][] = ["Navigate", "Actions", "External"];

const icons: Record<CommandItemData["type"], typeof Hash> = {
  navigate: Hash,
  resume: Download,
  theme: MoonStar,
  external: ExternalLink,
  assistant: Sparkles,
};

export function CommandPalette() {
  const { open, setOpen } = useCommandPalette();
  const { resolvedTheme, setTheme } = useTheme();

  function runCommand(item: CommandItemData) {
    setOpen(false);

    switch (item.type) {
      case "navigate":
        if (item.targetId) {
          setTimeout(() => scrollToSection(item.targetId!), 50);
        }
        break;
      case "resume": {
        const link = document.createElement("a");
        link.href = siteConfig.resumeUrl;
        link.download = "";
        link.click();
        break;
      }
      case "theme":
        setTheme(resolvedTheme === "dark" ? "light" : "dark");
        break;
      case "external":
        if (item.href) window.open(item.href, "_blank", "noopener,noreferrer");
        break;
      case "assistant":
        setTimeout(() => window.dispatchEvent(new Event("open-assistant")), 50);
        break;
    }
  }

  return (
    <CommandDialog open={open} onOpenChange={setOpen} title="Command Palette" description="Search commands">
      <Command>
        <CommandInput placeholder="Search sections, actions..." />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          {groupOrder.map((group) => {
            const items = commandItems.filter((item) => item.group === group);
            if (items.length === 0) return null;
            return (
              <CommandGroup key={group} heading={group}>
                {items.map((item) => {
                  const Icon = icons[item.type];
                  return (
                    <CommandItem key={item.id} onSelect={() => runCommand(item)}>
                      <Icon aria-hidden="true" />
                      <span>{item.label}</span>
                    </CommandItem>
                  );
                })}
              </CommandGroup>
            );
          })}
        </CommandList>
      </Command>
    </CommandDialog>
  );
}
