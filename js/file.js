var fs = require('fs');

var OFFICE_LON = 24.775185;
var OFFICE_LAT = 42.150596;

async function idk() {
    var fileData = fs.readFileSync('names.json', 'utf8');
    var lines = fileData.split('\n');

    for (var i = 0; i < lines.length; i = i + 1) {
        var cleanLine = lines[i].trim();

        if (cleanLine != '') {
            var person = JSON.parse(cleanLine);

            var name = 'Unknown';
            if (person.fullName != null) {
                name = person.fullName;
            } else if (person.full_name != null) {
                name = person.full_name;
            } else if (person.name != null) {
                name = person.name;
            } else if (person.fullname != null) {
                name = person.fullname;
            } else if (person.first_name != null) {
                name = person.first_name + ' ' + person.last_name;
            }

            var lon = person.longitude;
            if (lon == null) {
                lon = person.lon;
            }
            if (lon == null) {
                lon = person.lng;
            }

            var lat = person.latitude;
            if (lat == null) {
                lat = person.lat;
            }

            var url = "https://router.project-osrm.org/route/v1/driving/" + OFFICE_LON + "," + OFFICE_LAT + ";" + lon + "," + lat + "?overview=false";

            try {
                var response = await fetch(url);
                var res = await response.json();

                if (res.routes && res.routes[0]) {
                    var distance = res.routes[0].distance;
                    var km = distance / 1000;
                    var roundedKm = Math.round(km * 100) / 100;

                    var status = "❌";
                    if (km <= 100) {
                        status = "✅";
                    }

                    console.log(name + ": " + roundedKm + " km " + status);
                }
            } catch (e) {
                console.log("error " + e);
            }
        }
    }
}

idk();