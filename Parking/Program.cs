using Microsoft.EntityFrameworkCore;
using Parking.Infrastructure.Data;
using Parking.Domain.Interfaces;
using Parking.Application.Interfaces;
using Parking.Infrastructure.Business;
using Microsoft.OpenApi.Models;

using Quartz;
using Quartz.Impl;
using Quartz.Spi;
using Parking.Jobs;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddControllers();

// Configure PostgreSQL as the database provider
builder.Services.AddDbContext<ApplicationDbContext>(
    options =>
    options.UseNpgsql(
        builder.Configuration.GetConnectionString("DefaultConnection"),
        b => b.MigrationsAssembly("Parking")
    )
);

// Register your repositories
builder.Services.AddScoped<ICarsRepository, CarsRepository>();
builder.Services.AddScoped<IColorsRepository, ColorsRepository>();
builder.Services.AddScoped<IFloorsRepository, FloorsRepository>();
builder.Services.AddScoped<IMarksRepository, MarksRepository>();
builder.Services.AddScoped<IModelsRepository, ModelsRepository>();
builder.Services.AddScoped<IOrdersRepository, OrdersRepository>();
builder.Services.AddScoped<IOwnersRepository, OwnersRepository>();
builder.Services.AddScoped<IParkingPlacesRepository, ParkingPlacesRepository>();
builder.Services.AddScoped<IPostsRepository, PostsRepository>();
builder.Services.AddScoped<IStaffRepository, StaffRepository>();
builder.Services.AddScoped<IStaffBusiness, StaffBusiness>();

builder.Services.AddQuartz(q =>
{
    q.UseMicrosoftDependencyInjectionJobFactory();

    var updateServiceTableJobKey = new JobKey("UpdateServiceTableJob");
    q.AddJob<UpdateServiceTableJob>(opts => opts.WithIdentity(updateServiceTableJobKey));

    q.AddTrigger(opts => opts
        .ForJob(updateServiceTableJobKey)
        .WithIdentity("UpdateServiceTableJob-trigger")
        .WithSimpleSchedule(x => x
            .WithIntervalInHours(12)
            .RepeatForever())
        .StartNow());

    var updateParkingPlacesJobKey = new JobKey("UpdateParkingPlacesJob");
    q.AddJob<UpdateParkingPlacesJob>(opts => opts.WithIdentity(updateParkingPlacesJobKey));

    q.AddTrigger(opts => opts
        .ForJob(updateParkingPlacesJobKey)
        .WithIdentity("UpdateParkingPlacesJob-trigger")
        .WithSimpleSchedule(x => x
            .WithIntervalInSeconds(15)
            .RepeatForever())
        .StartNow()); 
    
    var updateParkingCountsJobKey = new JobKey("UpdateParkingCountsJob");
    q.AddJob<UpdateParkingCountsJob>(opts => opts.WithIdentity(updateParkingCountsJobKey));

    q.AddTrigger(opts => opts
        .ForJob(updateParkingCountsJobKey)
        .WithIdentity("UpdateParkingCountsJob-trigger")
        .WithSimpleSchedule(x => x
            .WithIntervalInSeconds(15)
            .RepeatForever())
        .StartNow());
});

builder.Services.AddQuartzHostedService(q => q.WaitForJobsToComplete = true);

// Register Swagger services
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(c =>
{
    c.SwaggerDoc("v1", new OpenApiInfo { Title = "Parking API", Version = "v1" });
});


builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowOrigin",
        builder => builder
            .AllowAnyOrigin()
            .AllowAnyMethod()
            .AllowAnyHeader());
});

var app = builder.Build();

app.UseCors("AllowOrigin");

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseDeveloperExceptionPage();
    app.UseSwagger();
    app.UseSwaggerUI(c =>
    {
        c.SwaggerEndpoint("/swagger/v1/swagger.json", "Parking API v1");
        c.RoutePrefix = string.Empty; // Swagger будет доступен по адресу http://localhost:<port>
    });
}
else
{
    app.UseSwagger();
    app.UseSwaggerUI(c =>
    {
        c.SwaggerEndpoint("/swagger/v1/swagger.json", "Parking API v1");
    });
}


app.UseHttpsRedirection();

app.UseAuthorization();

app.MapControllers();

app.Run();
