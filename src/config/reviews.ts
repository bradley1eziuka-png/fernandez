// ───────────────────────────────────────────────────────────────────────────
// Genuine Google reviews, transcribed from supplied Google review screenshots.
// `text` is the full review, verbatim: do not edit, paraphrase, or add sentences.
// Where a card shows only part of a long review, `excerpt` holds the displayed
// opening, copied verbatim and cut at a sentence end; the card appends an
// ellipsis so the shortening is visible. Never reconstruct hidden text.
// No relative dates ("2 weeks ago") are stored because they go stale.
//
// These are displayed as ordinary page content. They are deliberately NOT
// emitted as Review / AggregateRating structured data.
// ───────────────────────────────────────────────────────────────────────────
export type GoogleReview = {
  id: string;
  name: string;
  rating: 5;
  text: string;
  /** Verbatim opening of `text`, shown (with an ellipsis) instead of the full review. */
  excerpt?: string;
};

export const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    id: "william-mccarthy",
    name: "William McCarthy",
    rating: 5,
    text: "Christian and his team of professionals are the best painters we have ever had in our home. They do impeccable work, the detail and the prep work is so evident once the painting has been completed.",
  },
  {
    id: "kristen-lane",
    name: "Kristen Lane",
    rating: 5,
    text: "Absolutely outstanding! Christian and his team exceeded every expectation and completely transformed my porch and deck. Their attention to detail, professionalism, and pride in their work were evident from start to finish.",
  },
  {
    id: "dave-durney",
    name: "Dave Durney",
    rating: 5,
    text: "Fernandez Painting did phenomenal work for us in our basement. We had block walls painted white and the ceiling painted black. Their choice of paint was excellent for the space and their craftsmanship was perfect.",
  },
  {
    id: "jaimie-lasky-mcfarlin",
    name: "Jaimie Lasky-McFarlin",
    rating: 5,
    text: "Christian and his team did an outstanding job painting our 1920s farmhouse, and we couldn’t be happier with the results.",
  },
  {
    id: "d-jam",
    name: "D Jam",
    rating: 5,
    text: "This honestly was the easiest process and the work done was impeccable. I also felt that the price was very fair. The house looks amazing. Chris showed up exactly when he said he would and worked until the job was completed. He takes pride in his work and it shows. I highly recommend.",
    excerpt:
      "This honestly was the easiest process and the work done was impeccable. I also felt that the price was very fair. The house looks amazing.",
  },
  {
    id: "jane-davis",
    name: "Jane Davis",
    rating: 5,
    text: "Best painters ever! Christian and his crew showed up at 8 in the morning, painted and cleaned up— the whole job was done in 2 days!",
  },
  {
    id: "bob-b",
    name: "Bob B.",
    rating: 5,
    text: "Professional, thorough, respectful and reasonably priced. I couldn’t be happier with the job Christian and his crew did on my 1951 Saltbox Colonial. Attention to detail, fantastic prep and great communication every step of the way. Would highly recommend them without hesitation. They certainly exceeded my expectations.",
    excerpt:
      "Professional, thorough, respectful and reasonably priced. I couldn’t be happier with the job Christian and his crew did on my 1951 Saltbox Colonial.",
  },
  {
    id: "judy-w",
    name: "Judy W",
    rating: 5,
    text: "Christian and his painters were wonderful! They worked very efficiently and did a beautiful job. They were helpful and courteous and nice to our cat.",
  },
  {
    id: "kevin-koppes",
    name: "Kevin Koppes",
    rating: 5,
    text: "Chris and crew are the best! They made our place look beautiful!",
  },
  {
    id: "ross-jervis",
    name: "Ross Jervis",
    rating: 5,
    text: "Like all of their customers, my family and I are incredibly pleased and impressed by Christian and his team’s skilled work.",
  },
  {
    id: "alex-smith",
    name: "Alex Smith",
    rating: 5,
    text: "Christian and Eddie did an amazing job with my interior painting. They were so nice and really cared about making sure I was happy with my rooms.",
  },
];
