import { useState, useEffect } from "react";
import { Button, cn } from "@heroui/react";
import { Disclosure } from "@headlessui/react";
import Logo from "../../assets/logoBlack.png";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import PhoneRoundedIcon from "@mui/icons-material/PhoneRounded";

export default function Navbar() {
  const [currentUrl, setCurrentUrl] = useState("");

  useEffect(() => {
    setCurrentUrl(window.location.pathname);
  }, []);

  return (
    <Disclosure as="nav" className="bg-zinc-900 shadow">
      {({ open }) => (
        <>
          <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
            <div className="relative flex h-16 justify-between">
              <div className="absolute inset-y-0 left-0 flex items-center sm:hidden">
                {/* Mobile menu button */}
                <Disclosure.Button className="relative inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-gray-100 hover:text-white focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary">
                  <span className="absolute -inset-0.5" />
                  <span className="sr-only">Menu principale</span>
                  {open ? (
                    <CloseRoundedIcon
                      className="block h-6 w-6"
                      aria-hidden="true"
                    />
                  ) : (
                    <MenuRoundedIcon
                      className="block h-6 w-6"
                      aria-hidden="true"
                    />
                  )}
                </Disclosure.Button>
              </div>

              <div className="flex flex-1 items-center justify-center sm:items-stretch sm:justify-start">
                <div className="flex flex-shrink-0 items-center">
                  <img className=" h-32 w-auto" src={Logo} alt="Verdi13 Logo" />
                </div>
                <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
                  {/* Current: "border-indigo-500 text-white", Default: "border-transparent text-white hover:border-gray-300 hover:text-gray-700" */}
                  <a
                    href="/"
                    className={cn(
                      "inline-flex items-center border-b-2 px-1 pt-1 text-sm font-medium",
                      currentUrl === "/"
                        ? "border-white text-white"
                        : "border-transparent text-white hover:border-gray-300 hover:text-gray-700"
                    )}
                  >
                    Home
                  </a>
                  <a
                    href="/prodotti"
                    className={cn(
                      "inline-flex items-center border-b-2 px-1 pt-1 text-sm font-medium",
                      currentUrl === "/prodotti"
                        ? "border-white text-white"
                        : "border-transparent text-white hover:border-gray-300 hover:text-gray-700"
                    )}
                  >
                    I nostri prodotti
                  </a>
                  <a
                    href="/menu"
                    className={cn(
                      "inline-flex items-center border-b-2 px-1 pt-1 text-sm font-medium",
                      currentUrl === "/menu"
                        ? "border-white text-white"
                        : "border-transparent text-white hover:border-gray-300 hover:text-gray-700"
                    )}
                  >
                    Menu
                  </a>
                  <a
                    href="/chi-siamo"
                    className={cn(
                      "inline-flex items-center border-b-2 px-1 pt-1 text-sm font-medium",
                      currentUrl === "/chi-siamo"
                        ? "border-white text-white"
                        : "border-transparent text-white hover:border-gray-300 hover:text-gray-700"
                    )}
                  >
                    Chi siamo
                  </a>
                </div>
              </div>
              <div className="absolute inset-y-0 right-0 flex items-center pr-2 sm:static sm:inset-auto sm:ml-6 sm:pr-0">
                <div className="md:flex hidden">
                  <Button
                    radius="sm"
                    color="primary"
                    startContent={<PhoneRoundedIcon />}
                  >
                    Prenota adesso!
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <Disclosure.Panel className="sm:hidden">
            <div className="space-y-1 pb-4 pt-2">
              {/* Current: "bg-indigo-50 border-indigo-500 text-indigo-700", Default: "border-transparent text-white hover:bg-gray-50 hover:border-gray-300 hover:text-gray-700" */}
              <Disclosure.Button
                as="a"
                href="/"
                className={cn(
                  "block border-l-4 py-2 pl-3 pr-4 text-base font-medium",
                  currentUrl === "/"
                    ? "border-white bg-[#fac596] text-white"
                    : "border-transparent text-white hover:border-gray-300 hover:bg-gray-50 hover:text-gray-700"
                )}
              >
                Home
              </Disclosure.Button>
              <Disclosure.Button
                as="a"
                href="/prodotti"
                className={cn(
                  "block border-l-4 py-2 pl-3 pr-4 text-base font-medium",
                  currentUrl === "/prodotti"
                    ? "border-white bg-[#fac596] text-white"
                    : "border-transparent text-white hover:border-gray-300 hover:bg-gray-50 hover:text-gray-700"
                )}
              >
                I nostri prodotti
              </Disclosure.Button>
              <Disclosure.Button
                as="a"
                href="/menu"
                className={cn(
                  "block border-l-4 py-2 pl-3 pr-4 text-base font-medium",
                  currentUrl === "/menu"
                    ? "border-white bg-[#fac596] text-white"
                    : "border-transparent text-white hover:border-gray-300 hover:bg-gray-50 hover:text-gray-700"
                )}
              >
                Menu
              </Disclosure.Button>
              <Disclosure.Button
                as="a"
                href="/chi-siamo"
                className={cn(
                  "block border-l-4 py-2 pl-3 pr-4 text-base font-medium",
                  currentUrl === "/chi-siamo"
                    ? "border-white bg-[#fac596] text-white"
                    : "border-transparent text-white hover:border-gray-300 hover:bg-gray-50 hover:text-gray-700"
                )}
              >
                Chi siamo
              </Disclosure.Button>
            </div>
            <div className="py-5 px-3">
              <Button
                radius="sm"
                color="primary"
                startContent={<PhoneRoundedIcon />}
                fullWidth
              >
                Prenota adesso!
              </Button>
            </div>
          </Disclosure.Panel>
        </>
      )}
    </Disclosure>
  );
}
