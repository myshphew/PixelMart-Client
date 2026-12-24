"use client";

import { Button, SearchField } from "@heroui/react";
import { Search, X } from "lucide-react";
import Form from "next/form";
import Link from "next/link";
import {
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
} from "react";
import { categoryNav } from "@/lib/navigation";

/**
 * An icon that opens into a search field, with the categories below it. The
 * field grows from the icon and fills the space this component is given.
 */
export function NavSearch() {
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const close = () => setIsOpen(false);

  useEffect(() => {
    if (!isOpen) return;
    inputRef.current?.focus();

    function closeFromOutside({ target }: PointerEvent) {
      if (!rootRef.current?.contains(target as Node)) setIsOpen(false);
    }
    document.addEventListener("pointerdown", closeFromOutside);
    return () => document.removeEventListener("pointerdown", closeFromOutside);
  }, [isOpen]);

  function toggle() {
    // Starts empty again after an earlier search.
    if (!isOpen) formRef.current?.reset();
    setIsOpen(!isOpen);
  }

  function handleKeyDown({ key }: KeyboardEvent) {
    if (key !== "Escape" || !isOpen) return;
    close();
    toggleRef.current?.focus();
  }

  function handleBlur({ currentTarget, relatedTarget }: FocusEvent) {
    if (relatedTarget && !currentTarget.contains(relatedTarget)) close();
  }

  return (
    <div
      ref={rootRef}
      // The navbar makes room for the field on phones when this is "open".
      data-search={isOpen ? "open" : "closed"}
      onKeyDown={handleKeyDown}
      onBlur={handleBlur}
      className="group/search relative flex h-full min-w-0 flex-1 items-center justify-end sm:max-lg:ml-4"
    >
      <Form
        ref={formRef}
        action="/products"
        role="search"
        inert={!isOpen}
        onSubmit={close}
        className="absolute right-0 w-11 max-w-2xl opacity-0 transition-[width,opacity] duration-500 ease-[cubic-bezier(0.4,0,0.15,1)] group-data-[search=open]/search:w-full group-data-[search=open]/search:opacity-100 motion-reduce:transition-none lg:w-10"
      >
        <SearchField name="search" aria-label="Search products" fullWidth>
          <SearchField.Group className="h-11 rounded-xl lg:h-10">
            <SearchField.SearchIcon className="ms-3.5" />
            <SearchField.Input
              ref={inputRef}
              placeholder="Search products"
              className="min-w-0 pe-12 placeholder:text-muted placeholder:opacity-100"
            />
          </SearchField.Group>
        </SearchField>
      </Form>

      <Button
        ref={toggleRef}
        isIconOnly
        variant="ghost"
        aria-label={isOpen ? "Close search" : "Search products"}
        onPress={toggle}
        // Inside the open field, a hover square would cover its edge.
        className="size-11 group-data-[search=open]/search:[--button-bg-hover:transparent] md:size-11 lg:size-10"
      >
        {isOpen ? (
          <X aria-hidden className="size-5" />
        ) : (
          <Search aria-hidden className="size-5" />
        )}
      </Button>

      <nav
        aria-label="Browse by category"
        inert={!isOpen}
        className="absolute top-full right-0 mt-2 w-full max-w-2xl -translate-y-2 rounded-2xl bg-overlay p-4 opacity-0 shadow-overlay transition-[opacity,translate] duration-200 sm:min-w-76 group-data-[search=open]/search:translate-y-0 group-data-[search=open]/search:opacity-100 group-data-[search=open]/search:delay-300 motion-reduce:transition-none"
      >
        <p aria-hidden className="text-sm font-semibold text-muted">
          Browse by category
        </p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {categoryNav.map(({ label, href }) => (
            <li key={href}>
              <Link
                href={href}
                onClick={close}
                className="flex h-10 items-center rounded-lg bg-default px-3.5 text-sm font-semibold transition-colors hover:bg-foreground hover:text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
