import Link from "next/link";

type NavBarProps = {
  nav1Name: string;
};

const navList = [
  {
    name: "Home",
    path: "/",
  },
  {
    name: "Pricing",
    path: "/pricing",
  },
  {
    name: "Blog",
    path: "/blog",
  },
  {
    name: "About",
    path: "/about",
  },
  {
    name: "Contact",
    path: "/contact",
  },
];

export default function Navbar({ nav1Name: name }: NavBarProps) {
  return (
    <nav className="bg-white dark:bg-gray-800 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link
              href="/"
              className="text-xl font-bold text-gray-900 dark:text-white"
            >
              My App & My Name is {name}
            </Link>
          </div>
          <div className="flex items-center space-x-4">
            {navList.map((linkElement, index) => (
              <Link
                key={index}
                href={linkElement.path}
                className="text-gray-700 dark:text-gray-300 hover:text-blue-500"
              >
                {linkElement.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
