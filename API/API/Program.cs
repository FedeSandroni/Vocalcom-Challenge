using Microsoft.OpenApi.Models;
using System.Reflection;
using System.Text.Json.Serialization;

WebApplicationBuilder builder = WebApplication.CreateBuilder(args);

const string swaggerDocName = "v1";
const string apiTitle = "Vocalcom Challenge API";

builder.Services
    .AddControllers()
    .AddJsonOptions(options =>
    {
        options.JsonSerializerOptions.ReferenceHandler = ReferenceHandler.IgnoreCycles;
        options.JsonSerializerOptions.WriteIndented = true;
    });


//Here you can add Authentication to add issuer, audience and key for bearer token validation if needed
//
//builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
//    .AddJwtBearer(options =>
//    {
//        options.TokenValidationParameters = new TokenValidationParameters
//        {
//            ValidateIssuer = true,
//            ValidateAudience = true,
//            ValidateLifetime = true,
//            ValidateIssuerSigningKey = true,
//            ValidIssuer = configuration["Token:Issuer"],
//            ValidAudience = configuration["Token:Audience"],
//            IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(configuration["Token:Key"]!))
//        };
//    });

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

    string xmlFile = $"{Assembly.GetExecutingAssembly().GetName().Name}.xml";
    string xmlPath = Path.Combine(AppContext.BaseDirectory, xmlFile);
    options.IncludeXmlComments(xmlPath, includeControllerXmlComments: true);

    //OpenApiSecurityScheme for bearer token can be added here if authentication is implemented
    //
    //OpenApiSecurityScheme? jwtSecurityScheme = new()
    //{
    //    Scheme = "bearer",
    //    BearerFormat = "JWT",
    //    Name = "JWT Authentication",
    //    In = ParameterLocation.Header,
    //    Type = SecuritySchemeType.Http,
    //    Description = "Put **_ONLY_** your JWT Bearer token on textbox below!",
    //    Reference = new OpenApiReference
    //    {
    //        Id = JwtBearerDefaults.AuthenticationScheme,
    //        Type = ReferenceType.SecurityScheme
    //    }
    //};
    //
    //options.AddSecurityDefinition(jwtSecurityScheme.Reference.Id, jwtSecurityScheme);
    //options.AddSecurityRequirement(new OpenApiSecurityRequirement
    //{
    //    { jwtSecurityScheme, Array.Empty<string>() }
    //});
});

WebApplication app = builder.Build();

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

//app.UseAuthorization(); //Enable this line if authentication is implemented

app.MapControllers();

app.Run();
