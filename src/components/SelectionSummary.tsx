'use client';
import { useSelection } from '@/state/selection';
import { useI18n } from '@/i18n/I18nProvider';
import { useIrACotizar } from '@/lib/cotizar';
import { Sheet } from './Sheet';
import { SelectionList } from './SelectionList';

export function SelectionSummary() {
  const { selection, summaryOpen, setSummaryOpen } = useSelection();
  const { t: { summary: t, common } } = useI18n();
  const irACotizar = useIrACotizar();
  const close = () => setSummaryOpen(false);
  const goQuote = () => { close(); irACotizar(); };
  return (
    <Sheet
      open={summaryOpen}
      onClose={close}
      labelledBy="sumTitle"
      kickerId="sumTitle"
      kicker={common.yourSelection}
      closeLabel={t.close}
      footer={
        <div className="row">
          <button className="btn btn-primary" type="button" onClick={goQuote}>{common.requestQuote}</button>
          <button className="btn btn-ghost" type="button" onClick={close}>{common.keepBrowsing}</button>
        </div>
      }
    >
      {selection.size ? (
        <>
          <p className="sum-empty">{t.intro}</p>
          <SelectionList />
          <span className="price">{common.priceOnRequest}</span>
        </>
      ) : (
        <p className="sum-empty">{t.empty}</p>
      )}
    </Sheet>
  );
}
