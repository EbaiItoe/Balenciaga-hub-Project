let profileService;

class ProfileService
{
    loadProfile()
    {
        const url = `${config.baseUrl}/profile`;
        const headers = userService.getHeaders();

        axios.get(url, { headers })
             .then(response => {
                 templateBuilder.build("profile", response.data, "main");
             })
             .catch(error => {
                 console.error(error);
                 templateBuilder.append(
                     "error",
                     { error: "Load profile failed." },
                     "errors"
                 );
             });
    }

    updateProfile(profile)
    {
        const url = `${config.baseUrl}/profile`;
        const headers = userService.getHeaders();

        axios.put(url, profile, { headers })
             .then(() => {
                 templateBuilder.append(
                     "message",
                     { message: "The profile has been updated." },
                     "errors"
                 );
             })
             .catch(error => {
                 console.error(error);
                 templateBuilder.append(
                     "error",
                     { error: "Save profile failed." },
                     "errors"
                 );
             });
    }
}

document.addEventListener("DOMContentLoaded", () => {
    profileService = new ProfileService();
});
