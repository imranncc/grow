# Keep search state in the link

A renter can reload a detail page without losing the search that led there. Component memory would lose the filters. Browser storage would make the same link depend on earlier visits. A fragment keeps the search reproducible with a local file, at the cost of visible history and a link that needs the same catalogue.

The menus own the valid filter values. Missing or unknown options mean unrestricted. Both limits include equality. Reject a missing or filtered-out home with a return path, since silently opening another home could display the wrong rent. Render only trusted fixture fields and encode navigation through URLSearchParams.

Revisit this design if listings become external. Validate records and render external strings as text before accepting a feed. Live availability would need a separate source of truth.

## Keep comparison independent of search

A renter may compare a stretch option with a cheaper home. Limiting the menus to current matches would discard a selection when the budget changes. Both menus read the full catalogue and compute second minus first. Repeating a home prompts for another choice. A reset clears search filters only. Comparison stays in the page and cannot be shared by link. Reconsider if saving pairs becomes important.
