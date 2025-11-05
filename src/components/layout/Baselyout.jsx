import { Outlet } from 'react-router-dom';
import logo from '../../../public/logo.svg';

const BaseLayout = () => {
  return (
    <div>
      <img className='mb-5' width={70} src={logo} alt="" />
      <Outlet />
    </div>
  );
};

export default BaseLayout;