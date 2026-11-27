export interface RatingHistory {
  contestId: number
  contestName: string
  rating: number
  ratingChange: number
  contestTime: string
}

export async function fetchRatingHistory(): Promise<RatingHistory[]> {
  const response = await fetch(
    "http://localhost:8081/api/codeforces/rating-history"
  )

  if (!response.ok) {
    throw new Error("Failed to fetch rating history")
  }

  return response.json()
}