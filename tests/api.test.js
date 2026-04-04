const { getWeatherByCity } = require("../assets/js/api");

global.fetch = jest.fn();

beforeEach(() => {
    jest.clearAllMocks();
});

describe("Testes Unitários - App de Clima", () => {

    test("1. Nome de cidade válido retorna dados meteorológicos", async () => {
        fetch
            .mockResolvedValueOnce({
                ok: true,
                json: async () => ({
                    results: [{ latitude: -23.55, longitude: -46.63, name: "São Paulo", country: "Brasil" }]
                })
            })
            .mockResolvedValueOnce({
                ok: true,
                json: async () => ({
                    current_weather: { temperature: 25 }
                })
            });

        const result = await getWeatherByCity("São Paulo");

        expect(result.city).toBe("São Paulo, Brasil");
        expect(result.temperature).toBe(25);
    });

    test("2. Nome de cidade inexistente lança exceção", async () => {
        fetch.mockResolvedValueOnce({
            ok: true,
            json: async () => ({ results: [] })
        });

        await expect(getWeatherByCity("CidadeFake"))
            .rejects.toThrow("Cidade não encontrada");
    });

    test("3. Entrada vazia retorna erro de validação", async () => {
        await expect(getWeatherByCity(""))
            .rejects.toThrow("Cidade é obrigatória");
    });

    test("4. Falha da API gera erro adequado", async () => {
        fetch.mockResolvedValueOnce({ ok: false });

        await expect(getWeatherByCity("Paris"))
            .rejects.toThrow("Erro na API de geolocalização");
    });

});

describe("Casos Extremos", () => {

    test("Limite de requisições excedido", async () => {
        fetch.mockRejectedValueOnce(new Error("429 Too Many Requests"));

        await expect(getWeatherByCity("Rio"))
            .rejects.toThrow();
    });

    test("Conexão lenta / instável", async () => {
        fetch.mockRejectedValueOnce(new Error("Network timeout"));

        await expect(getWeatherByCity("Lisboa"))
            .rejects.toThrow();
    });

    test("Mudança inesperada no JSON", async () => {
        fetch
        .mockResolvedValueOnce({
            ok: true,
            json: async () => ({
                results: [{ latitude: 1, longitude: 1, name: "Teste", country: "Teste" }]
            })
        })
        .mockResolvedValueOnce({
            ok: true,
            json: async () => ({}) // sem current_weather
        });

        await expect(getWeatherByCity("Teste"))
            .rejects.toThrow("Formato inesperado da resposta");
    });

});