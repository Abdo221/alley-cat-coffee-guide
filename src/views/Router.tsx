import { useRoute } from '../hooks/useRoute';
import { useScrollToTop } from '../hooks/useScrollToTop';
import { DrinkScreen } from './screens/DrinkScreen';
import { GuideScreen } from './screens/GuideScreen';
import { MenuScreen } from './screens/MenuScreen';
import { OrderScreen } from './screens/OrderScreen';
import { WelcomeScreen } from './screens/WelcomeScreen';

/** Shows the screen that belongs to the current address. Each new address starts a fresh screen. */
export function Router() {
  const { route, address } = useRoute();
  useScrollToTop(address);

  switch (route.screen) {
    case 'welcome':
      return <WelcomeScreen key={address} />;
    case 'menu':
      return <MenuScreen key={address} />;
    case 'guide':
      return <GuideScreen key={address} answers={route.answers} />;
    case 'drink':
      return <DrinkScreen key={address} address={route} />;
    case 'order':
      return <OrderScreen key={address} address={route} />;
  }
}
