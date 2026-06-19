import { configureStore } from "@reduxjs/toolkit";

describe("footballApi RTK Query", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it("builds the Football Data API request with auth header", async () => {
    vi.resetModules();
    vi.stubEnv("VITE_FOOTBALL_API_TOKEN", "football-token");
    const { footballApi } = await import("../../api/footballApi");

    const OriginalRequest = globalThis.Request;

    class RequestWithBase extends OriginalRequest {
      constructor(input: RequestInfo | URL, init?: RequestInit) {
        if (typeof input === "string" && input.startsWith("/")) {
          super(new URL(input, "http://localhost").toString(), init);
          return;
        }

        super(input, init);
      }
    }

    vi.stubGlobal("Request", RequestWithBase);

    const fetchMock = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(
        new Response(JSON.stringify({ teams: [] }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        }),
      );

    const store = configureStore({
      reducer: {
        [footballApi.reducerPath]: footballApi.reducer,
      },
      middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(footballApi.middleware),
    });

    const queryPromise = store.dispatch(
      footballApi.endpoints.getTeamsByCompetition.initiate("PL"),
    );
    const queryResult = await queryPromise;

    expect(queryResult.data).toEqual({ teams: [] });
    expect(fetchMock).toHaveBeenCalledTimes(1);

    const request = fetchMock.mock.calls[0][0] as Request;
    expect(request.url).toContain("/api/competitions/PL/teams");
    expect(request.headers.get("X-Auth-Token")).toBe("football-token");

    queryPromise.unsubscribe();
  });

  it("builds searchPlayers query params and API-Football header", async () => {
    vi.resetModules();
    vi.stubEnv("VITE_API_FOOTBALL_API_TOKEN", "api-sports-token");
    const { apiFootballApi } = await import("../../api/footballApi");

    const fetchMock = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(
        new Response(JSON.stringify({ response: [] }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        }),
      );

    const store = configureStore({
      reducer: {
        [apiFootballApi.reducerPath]: apiFootballApi.reducer,
      },
      middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(apiFootballApi.middleware),
    });

    const queryPromise = store.dispatch(
      apiFootballApi.endpoints.searchPlayers.initiate({
        search: "Saka",
        season: 2024,
        leagueId: 39,
        page: 2,
      }),
    );
    const queryResult = await queryPromise;

    expect(queryResult.data).toEqual({ response: [] });
    expect(fetchMock).toHaveBeenCalledTimes(1);

    const request = fetchMock.mock.calls[0][0] as Request;
    const url = new URL(request.url);

    expect(url.origin + url.pathname).toBe("https://v3.football.api-sports.io/players");
    expect(url.searchParams.get("search")).toBe("Saka");
    expect(url.searchParams.get("season")).toBe("2024");
    expect(url.searchParams.get("league")).toBe("39");
    expect(url.searchParams.get("page")).toBe("2");
    expect(request.headers.get("x-apisports-key")).toBe("api-sports-token");

    queryPromise.unsubscribe();
  });

  it("omits optional league param when searching players without leagueId", async () => {
    vi.resetModules();
    const { apiFootballApi } = await import("../../api/footballApi");

    const fetchMock = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(
        new Response(JSON.stringify({ response: [] }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        }),
      );

    const store = configureStore({
      reducer: {
        [apiFootballApi.reducerPath]: apiFootballApi.reducer,
      },
      middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(apiFootballApi.middleware),
    });

    const queryPromise = store.dispatch(
      apiFootballApi.endpoints.searchPlayers.initiate({
        search: "Bellingham",
        season: 2024,
      }),
    );
    const queryResult = await queryPromise;

    expect(queryResult.data).toEqual({ response: [] });

    const request = fetchMock.mock.calls[0][0] as Request;
    const url = new URL(request.url);

    expect(url.searchParams.get("search")).toBe("Bellingham");
    expect(url.searchParams.get("season")).toBe("2024");
    expect(url.searchParams.get("page")).toBe("1");
    expect(url.searchParams.get("league")).toBeNull();

    queryPromise.unsubscribe();
  });
});
