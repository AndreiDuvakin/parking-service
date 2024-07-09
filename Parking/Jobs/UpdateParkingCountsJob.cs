using Microsoft.Extensions.Configuration;
using Npgsql;
using Quartz;
using System.Threading.Tasks;

namespace Parking.Jobs
{
    public class UpdateParkingCountsJob : IJob
    {
        private readonly IConfiguration _configuration;

        public UpdateParkingCountsJob(IConfiguration configuration)
        {
            _configuration = configuration;
        }

        public async Task Execute(IJobExecutionContext context)
        {
            string connectionString = _configuration.GetConnectionString("DefaultConnection");

            using (var connection = new NpgsqlConnection(connectionString))
            {
                await connection.OpenAsync();

                string query = @"
                    UPDATE ""Floors"" ""f""
                    SET ""FreeCount"" = (SELECT COUNT(*)
                                        FROM ""ParkingPlaces"" ""pp"" 
                                        WHERE (""pp"".""FloorId"" = ""f"".""Id"") 
                                        AND 
                                        (""pp"".""IsFree""))
                ";

                using (var command = new NpgsqlCommand(query, connection))
                {
                    await command.ExecuteNonQueryAsync();
                }
            }
        }
    }
}
