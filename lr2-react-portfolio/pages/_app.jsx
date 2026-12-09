import 'bootstrap/dist/css/bootstrap.min.css';
import '../src/bootstrap-overrides.css';
import '../src/App.css';

export default function PortfolioApp({ Component, pageProps }) {
  return <Component {...pageProps} />;
}
