import { Menu, MenuIcon, School } from 'lucide-react'
import React from 'react'
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from './ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { DropdownMenuGroup, DropdownMenuPortal, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger, Separator } from '@radix-ui/react-dropdown-menu';
import DarkMode from '@/pages/DarkMode';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Link, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useLogoutUserMutation } from '../../../client/features/api/authApi';

function Navbar() {
  const [logoutUser, { data, isSuccess }] = useLogoutUserMutation();
  let user = useSelector((store) => store.auth).auth.user;
  const navigate = useNavigate();
    const logoutHandler = async () => {
      await logoutUser();
    };
 // user = user.auth.user;
  console.log("user in nav", user);
  return (
    <div className="h-20 dark:bg-[#0A0A0A] pt-5 pb-5 bg-white border-b dark:border-b-gray-800 border-b-gray-500 fixed top-0 left-0 right-0 duration-300 z-10">
      <div className=" hidden md:flex max-w-7xl mx-auto  justify-between items-center">
        <div className="flex items-center gap-2">
          <Link to="/">
            <School />
          </Link>
          <h2 className="font-extrabold text-2xl">E-Learning</h2>
        </div>
        <div>
          {user ? (
            <div className="flex items-center gap-4">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button className="p-0 bg-transparent border-none shadow-none hover:bg-transparent focus:ring-0  rounded-full">
                    <Avatar className="h-10 w-10">
                      <AvatarImage
                        src={user.photoURL || "https://github.com/shadcn.png"}
                        alt="@shadcn"
                      />
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>

                <DropdownMenuContent className="w-56">
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <Link to="profile">Edit Profile</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Link to="my-learning">My Learning</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={logoutHandler}>
                    Log out
                  </DropdownMenuItem>
                 {user.role ==="instructor" ? <DropdownMenuItem className="mt-2">
                    <Button className="w-full bg-gradient-to-r from-violet-500 to-purple-700 text-white px-6 py-3 rounded-lg shadow-md hover:from-violet-600 hover:to-purple-800 transition-all duration-300"
                    onClick={()=>navigate("/admin")}>
                      Dashboard
                    </Button>
                  </DropdownMenuItem> : <></>}
                </DropdownMenuContent>
              </DropdownMenu>

              <DarkMode />
            </div>
          ) : (
            <div className="flex gap-4">
              <Button
                onClick={() => navigate("/login")}
                className="bg-gradient-to-r from-blue-500 to-blue-700 text-white px-6 py-3 rounded-lg shadow-md hover:from-blue-600 hover:to-blue-800 transition-all duration-300"
              >
                Login
              </Button>

              <Button
                onClick={() => navigate("/login")}
                className="bg-gradient-to-r from-green-500 to-green-700 text-white px-6 py-3 rounded-lg shadow-md hover:from-green-600 hover:to-green-800 transition-all duration-300"
              >
                Signup
              </Button>
              <DarkMode />
            </div>
          )}
        </div>
      </div>
      <div
        className={`flex md:hidden items-center px-4 h-full justify-end pb-10`}
      >
        {" "}
        <MobileNavbar />
      </div>
    </div>
  );
}

const MobileNavbar = () => {
    
    return (
      <>
        <Sheet>
          <SheetTrigger>
            <Button className="rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:from-blue-600 hover:to-purple-700 transition-all duration-300 p-3 shadow-lg">
              <Menu size={24} />
            </Button>
          </SheetTrigger>
          <SheetContent className={`bg-gray-900`}>
            
            <SheetHeader className={`mt-2`}>
              <SheetTitle>My account</SheetTitle>
            </SheetHeader>
            <Separator />
            <nav className="flex flex-col space-y-4 px-5">
              <span>Edit profile</span>
              <span>Mylearning</span>
              <span>Log in </span>
            </nav>
            {/* <SheetClose asChild>
              <Button type="submit">Log in</Button>
            </SheetClose> */}
            <SheetFooter>
              <Button className="w-full bg-gradient-to-r from-violet-500 to-purple-700 text-white px-6 py-3 rounded-lg shadow-md hover:from-violet-600 hover:to-purple-800 transition-all duration-300">
                Dashboard
              </Button>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </>
    );
}

export default Navbar

