
import './App.css';
import { Link } from 'react-router-dom';
import AppRouter from '../routes.jsx';


const App = () => {

  // let page;
  // const pathname = window.location.pathname;
  // console.log(pathname);

  // switch (pathname) {
  //   case '/Products':
  //     page = <Products />;
  //     break;
  //   case '/About':
  //     page = <About />;
  //     break;
  //   case '/':
  //     page = <Home />;
  //     break;
  //   default:
  //     page = <NotFound />;
  // }

  return (
    <>
      <header>
        <Link to='/'>Logo</Link>
        <nav>
          <ul>
            <li>
              <Link to='/products'>Products</Link>
            </li>
            <li>  
              <Link to='/about'>About</Link>
            </li>
          </ul>
        </nav>
      </header>
      <AppRouter />
    </>
  );
}

export default App;
