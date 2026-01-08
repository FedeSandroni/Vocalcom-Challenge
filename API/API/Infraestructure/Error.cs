namespace API.Infrastructure;

/// <summary>
/// Error catalog
/// Codes are stable and should not be reused with different meanings, the internal code must be unique in all the app.
/// </summary>
public static class Error
{
    //General errors
    public static ApiError E1 { get; } = new ApiError("An unexpected error occurred while performing the word search. Please try again later.", 1000);

    // Validation errors
    public static ApiError E2 { get; } = new ApiError("The request is invalid. The matrix or words list is null.", 1001);
    public static ApiError E3 { get; } = new ApiError("The matrix is invalid. It must be rectangular and non-empty.", 1002);
    public static ApiError E4 { get; } = new ApiError("The words list is empty. At least one word is required.", 1003);

    // Internal processing errors
    public static ApiError E5 { get; } = new ApiError("An internal error occurred while processing the word search.", 1004);
}
