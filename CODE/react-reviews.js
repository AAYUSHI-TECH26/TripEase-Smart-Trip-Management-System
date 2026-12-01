
(function () {
  const root = document.getElementById("homeReviews");
  if (!root || !window.React || !window.ReactDOM) return;   
  const { useState, createElement: h } = React;

  function ReviewCard({ review, pkgName }) {
    return h("article", { className: "card review" },
      h("p", { className: "stars" }, stars(review.rating)),
      h("p", null, review.text),
      h("p", null, h("strong", null, review.name)),
      pkgName && h("p", { className: "section-sub", style: { margin: "4px 0 0" } }, pkgName)
    );
  }

  
  function RatingFilter({ value, onChange }) {
    const options = [[0, "All"], [5, "5 stars"], [4, "4+ stars"], [3, "3+ stars"]];
    return h("div", { style: { display: "flex", gap: "10px", flexWrap: "wrap", marginBottom: "20px" } },
      options.map(([min, label]) =>
        h("button", {
          key: min, type: "button",
          className: "btn btn-small" + (value === min ? "" : " btn-ghost"),
          onClick: () => onChange(min)
        }, label)));
  }

 
  function Reviews() {
    const [minRating, setMinRating] = useState(0);
    const pkgs = get("packages");
    const list = get("reviews").filter(r => r.rating >= minRating).slice(-6).reverse();
    return h("div", null,
      h(RatingFilter, { value: minRating, onChange: setMinRating }),
      h("div", { className: "grid" },
        list.length
          ? list.map((r, i) => {
              const p = pkgs.find(x => x.id === r.pkgId);
              return h(ReviewCard, { key: i, review: r, pkgName: p ? p.name : "" });
            })
          : h("p", null, "No reviews for this rating yet.")));
  }

  root.classList.remove("grid");   
  root.innerHTML = "";
  ReactDOM.createRoot(root).render(h(Reviews));
})();