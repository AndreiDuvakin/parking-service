using Microsoft.Extensions.Configuration;
using Npgsql;
using Quartz;
using System.Threading.Tasks;

namespace Parking.Jobs
{
    public class UpdateServiceTableJob : IJob
    {
        private readonly IConfiguration _configuration;

        public UpdateServiceTableJob(IConfiguration configuration)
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
                    UPDATE ""Orders""
                    SET ""IsDelay"" = CASE
                        WHEN ""EndDate"" IS NOT NULL AND ""EndDate"" <= (""StartDate"" + INTERVAL '1 day' * ""PaitDays"") THEN false
                        WHEN ""EndDate"" IS NULL AND (""StartDate"" + INTERVAL '1 day' * ""PaitDays"") >= current_timestamp THEN false
                        ELSE true
                    END";

                using (var command = new NpgsqlCommand(query, connection))
                {
                    await command.ExecuteNonQueryAsync();
                }
            }
        }
    }
}
