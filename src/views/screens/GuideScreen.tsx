import { useGuideScreen } from '../../hooks/useGuideScreen';
import { Loaded } from '../components/Loaded';
import { DrinkListView } from './DrinkListView';
import { MissingView } from './MissingView';
import { QuestionView } from './QuestionView';

/** One step of the guide: the next question, or the drinks that fit the answers so far. */
export function GuideScreen({ answers }: { answers: string[] }) {
  const screen = useGuideScreen(answers);

  return (
    <Loaded state={screen}>
      {(model) => {
        switch (model.kind) {
          case 'question':
            return <QuestionView model={model} />;
          case 'drinks':
            return <DrinkListView model={model} />;
          case 'missing':
            return <MissingView model={model} />;
        }
      }}
    </Loaded>
  );
}
