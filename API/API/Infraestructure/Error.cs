namespace API.Infraestructure;

public static class Error
{
    public static ApiError E1 { get; } = new("SOMETHING ERROR TO RETURN", 1);
}