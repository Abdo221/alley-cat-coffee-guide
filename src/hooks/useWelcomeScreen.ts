import { hashOf } from '../services/navigation';
import type { Texts } from '../services/textService';
import { frameFor, type FrameModel } from './screenFrame';
import { useAsync, type Loadable } from './useAsync';
import { useServices } from './useServices';
import { useSession, type SessionState } from './useSession';

export interface WelcomeScreenModel {
  frame: FrameModel;
  greeting: string;
  question: string;
  helper: string;
  entries: EntryModel[];
  languageLabel: string;
  footer: string;
}

/** A way into the menu: the guided questions, or everything at once. */
export interface EntryModel {
  label: string;
  description: string;
  icon: string;
  href: string;
  primary: boolean;
}

export function useWelcomeScreen(): Loadable<WelcomeScreenModel> {
  const services = useServices();
  const session = useSession();

  return useAsync(async () => {
    const [texts, drinkCount] = await Promise.all([
      services.texts.textsFor(session.language),
      services.guide.drinkCount(),
    ]);
    return describeWelcome(texts, session, drinkCount);
  }, [services, session]);
}

function describeWelcome(texts: Texts, session: SessionState, drinkCount: number): WelcomeScreenModel {
  const cafe = session.cafeName;
  return {
    frame: frameFor({ screen: 'welcome' }, session, texts),
    greeting: texts.ui.text('welcome.greeting', { cafe }),
    question: texts.ui.text('welcome.question'),
    helper: texts.ui.text('welcome.helper'),
    entries: [
      {
        label: texts.ui.text('welcome.drink.label'),
        description: texts.ui.text('welcome.drink.description'),
        icon: 'cup',
        href: hashOf({ screen: 'guide', answers: [] }),
        primary: true,
      },
      {
        label: texts.ui.text('welcome.menu.label'),
        description: texts.ui.count('welcome.menu.description', drinkCount),
        icon: 'list',
        href: hashOf({ screen: 'menu' }),
        primary: false,
      },
    ],
    languageLabel: texts.ui.text('frame.language'),
    footer: texts.ui.text('welcome.footer', { cafe }),
  };
}
