using Microsoft.OpenApi.Models;
using System.Text.Json.Serialization;

var builder = WebApplication.CreateBuilder(args);

const string swaggerDocName = "v1";
const string apiTitle = "Vocalcom Challenge API";

builder.Services
    .AddControllers()
    .AddJsonOptions(options =>
    {
        options.JsonSerializerOptions.ReferenceHandler = ReferenceHandler.IgnoreCycles;
        options.JsonSerializerOptions.WriteIndented = true;
    });

builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
        policy.AllowAnyOrigin()
              .AllowAnyHeader()
              .AllowAnyMethod());
});

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(options =>
{
    options.SwaggerDoc(swaggerDocName, new OpenApiInfo
    {
        Title = apiTitle,
        Version = swaggerDocName
    });
});

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI(options =>
    {
        options.SwaggerEndpoint($"/swagger/{swaggerDocName}/swagger.json", $"{apiTitle} {swaggerDocName}");
        options.DefaultModelsExpandDepth(-1);
    });
}
else
{
    app.UseHttpsRedirection();
}


app.UseCors();

app.MapControllers();

app.Run();
