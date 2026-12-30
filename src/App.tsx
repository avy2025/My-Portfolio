import {useEffect} from 'react';
import {portfolioMarkup} from './portfolioMarkup';
import {initPortfolio} from './portfolioRuntime';

export default function App() {
  useEffect(() => {
    initPortfolio();
  }, []);

  return <div dangerouslySetInnerHTML={{__html: portfolioMarkup}} />;
}
