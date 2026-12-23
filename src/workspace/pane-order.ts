// The order a chart's study panes are saved in, and the one rule that puts them back.
// Pane and indicator ids are minted per chart, so a document cannot name them: a pane is
// saved as the ledger entries of the indicators it holds (see `PersistedPaneRef`).

/**
 * `live` with every key of `saved` it lacks added right after the nearest key that precedes
 * it in `saved` (first when none is live). The keys already in `live` keep their order, so a
 * pane the user moved meanwhile stays where they put it.
 */
export function mergePaneOrder(live: readonly string[], saved: readonly string[]): string[] {
    const out = [...live];
    saved.forEach((key, i) => {
        if (out.includes(key)) return;
        let at = 0;
        for (let p = i - 1; p >= 0 && at === 0; p -= 1) at = out.indexOf(saved[p]!) + 1;
        out.splice(at, 0, key);
    });
    return out;
}
