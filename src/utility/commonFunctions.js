

export const formatTime = (datetime) => {
    if(!datetime)
        return ''

 
    const isoString = datetime.replace(' ', 'T').slice(0, -3) + 'Z'; 

    const dateObject = new Date(isoString);

    const formattedDateUS = new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: 'numeric',
        minute: 'numeric',
        second: 'numeric',
        timeZoneName: 'short'
    }).format(dateObject);

    return  formattedDateUS;
    // console.log(formattedDateUS); 


}   