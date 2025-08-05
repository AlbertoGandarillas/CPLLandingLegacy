export interface ApplicationLogsData {
    Thread: String;
    Level: String;
    Logger: String;
    Message: String;
    Exception: String;
    Type: number;
    MenuID: number;
    UserID: number;
    UserName: String;
    UserEmail: String;
    CollegeID: number|undefined;
    ActionTaken: String;
  }

  export const applicationLogsApi = {
    create: async (data: ApplicationLogsData) => {
      const response = await fetch("/api/application-logs", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Failed to create log record");
      }

      return response.json();
    },
  }  