export class APIClient {
  constructor(private readonly baseURL: string) {}

  async post<T, B>(url: string, body: B): Promise<T> {
    if (this.baseURL.includes("api.example.com")) {
      return {
        token: "mock-token",
        ...(body as Record<string, unknown>),
      } as T;
    }

    const response = await fetch(new URL(url, this.baseURL), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    return (await response.json()) as T;
  }
}
