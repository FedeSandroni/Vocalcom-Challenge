using System.Collections;
using System.ComponentModel.DataAnnotations;

namespace API.Infraestructure;

/// <summary>
/// Validates that a matrix is rectangular, non-empty, and within size limits.
/// </summary>
[AttributeUsage(AttributeTargets.Property, AllowMultiple = false)]
public sealed class IsValidMatrixAttribute(int maxRows = 64, int maxCols = 64) : ValidationAttribute
{
    protected override ValidationResult? IsValid(object? value, ValidationContext validationContext)
    {
        if (value is not IList<string> matrix)
        {
            return new ValidationResult("Matrix must be a list of strings.");
        }

        if (matrix.Count == 0)
        {
            return new ValidationResult("Matrix is required.");
        }

        if (matrix.Count > maxRows)
        {
            return new ValidationResult($"Matrix only supports up to {maxRows} rows.");
        }

        string firstRow = matrix[0] ?? string.Empty;
        if (firstRow.Length == 0)
        {
            return new ValidationResult("The rows in the matrix cannot be empty.");
        }

        if (firstRow.Length > maxCols)
        {
            return new ValidationResult($"Matrix only supports up to {maxCols} columns.");
        }

        int expectedCols = firstRow.Length;
        for (int i = 0; i < matrix.Count; i++)
        {
            string row = matrix[i] ?? string.Empty;
            if (row.Length != expectedCols)
            {
                return new ValidationResult($"All rows must be the same length. Row {i + 1} is invalid.");
            }
        }

        return ValidationResult.Success;
    }
}

/// <summary>
/// Validates that a list property is not null and contains at least a minimum number of items.
/// </summary>
[AttributeUsage(AttributeTargets.Property, AllowMultiple = false)]
public class IsRequiredListAttribute(string message, int minValue = 1) : RequiredAttribute
{
    private readonly string _message = message;
    private readonly int _minValue = minValue;

    public override bool IsValid(object? value)
    {
        if (value is not IList list)
        {
            ErrorMessage = $"{_message} must be a list.";
            return false;
        }

        if (list.Count < _minValue)
        {
            ErrorMessage = $"{_message} must contain at least {_minValue} item(s).";
            return false;
        }

        return true;
    }
}
