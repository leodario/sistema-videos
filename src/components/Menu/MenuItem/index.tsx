import React from 'react';
import Link from "../../Link";

interface MenuItemProps extends React.HTMLAttributes<HTMLLIElement> {
  href?: string;
}

const MenuItem = ({ href= "#", children }: MenuItemProps) => {
  return (
    <li>
      <Link href={href}>
        {children}
      </Link>
    </li>
  )
}

export default MenuItem
