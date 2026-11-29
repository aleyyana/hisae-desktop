const servers = {
    hisae: {
        name: "Hisae's server",

        channels: {
            general: {
                name: "general",
                topic: "a little corner of the internet ♡",

                messages: [
                    {
                        author: "Yuna",
                        avatar: "Y",
                        time: "18:42",
                        text: "are you free tonight?"
                    },
                    {
                        author: "Hisae",
                        avatar: "H",
                        time: "18:44",
                        text: "I think so ♡ why?"
                    },
                    {
                        author: "Yuna",
                        avatar: "Y",
                        time: "18:45",
                        text: "I wanted to call you!"
                    },
                    {
                        author: "Minji",
                        avatar: "M",
                        time: "18:47",
                        text: "wait are we all calling tonight?"
                    }
                ]
            },

            random: {
                name: "random",
                topic: "say whatever you want",

                messages: [
                    {
                        author: "Minji",
                        avatar: "M",
                        time: "16:12",
                        text: "I just saw the cutest cat ever"
                    },
                    {
                        author: "Hisae",
                        avatar: "H",
                        time: "16:15",
                        text: "show me immediately"
                    },
                    {
                        author: "Minji",
                        avatar: "M",
                        time: "16:16",
                        text: "sending ♡"
                    }
                ]
            },

            media: {
                name: "media",
                topic: "photos, screenshots & random things",

                messages: [
                    {
                        author: "Hisae",
                        avatar: "H",
                        time: "14:20",
                        text: "new outfit btw"
                    },
                    {
                        author: "Yuna",
                        avatar: "Y",
                        time: "14:21",
                        text: "HELLO??? you look so good"
                    }
                ]
            },

            chill: {
                name: "chill",
                topic: "♡",

                messages: []
            },

            gaming: {
                name: "gaming",
                topic: "don't feed the enemy",

                messages: [
                    {
                        author: "Sunghoon",
                        avatar: "S",
                        time: "21:03",
                        text: "who is playing tonight?"
                    }
                ]
            }
        },

        members: [
            {
                name: "Yuna",
                avatar: "Y",
                status: "watching anime"
            },
            {
                name: "Minji",
                avatar: "M",
                status: "listening to music"
            },
            {
                name: "Sunghoon",
                avatar: "S",
                status: "playing League"
            }
        ]
    },

    friends: {
        name: "friends ♡",

        channels: {
            general: {
                name: "general",
                topic: "friends only",

                messages: [
                    {
                        author: "Minji",
                        avatar: "M",
                        time: "12:30",
                        text: "good morninggg"
                    },
                    {
                        author: "Hisae",
                        avatar: "H",
                        time: "12:34",
                        text: "morning ♡"
                    }
                ]
            },

            random: {
                name: "random",
                topic: "anything goes",

                messages: [
                    {
                        author: "Yuna",
                        avatar: "Y",
                        time: "13:10",
                        text: "I need new music recommendations"
                    }
                ]
            }
        },

        members: [
            {
                name: "Yuna",
                avatar: "Y",
                status: "online"
            },
            {
                name: "Minji",
                avatar: "M",
                status: "online"
            }
        ]
    },

    work: {
        name: "work",

        channels: {
            general: {
                name: "general",
                topic: "work stuff",

                messages: [
                    {
                        author: "Manager",
                        avatar: "M",
                        time: "09:02",
                        text: "Don't forget about tomorrow's meeting."
                    },
                    {
                        author: "Hisae",
                        avatar: "H",
                        time: "09:05",
                        text: "I won't, thank you!"
                    }
                ]
            },

            random: {
                name: "random",
                topic: "probably shouldn't be here",

                messages: []
            }
        },

        members: [
            {
                name: "Manager",
                avatar: "M",
                status: "working"
            }
        ]
    }
};


let currentServer = "hisae";
let currentChannel = "general";


export function initDiscord() {

    setupServers();

    setupChannels();

    setupMessageForm();

    renderDiscord();

}


/* =========================================================
   SERVERS
   ========================================================= */

function setupServers() {

    const serverButtons =
        document.querySelectorAll(".discord-server[data-server]");

    serverButtons.forEach(button => {

        button.addEventListener("click", () => {

            const server = button.dataset.server;

            if (!servers[server]) return;

            currentServer = server;

            const availableChannels =
                Object.keys(servers[server].channels);

            currentChannel =
                availableChannels[0] || null;

            serverButtons.forEach(item => {
                item.classList.remove("active");
            });

            button.classList.add("active");

            renderDiscord();

        });

    });

}


/* =========================================================
   CHANNELS
   ========================================================= */

function setupChannels() {

    const channelButtons =
        document.querySelectorAll(".discord-channel[data-channel]");

    channelButtons.forEach(button => {

        button.addEventListener("click", () => {

            const channel = button.dataset.channel;

            if (!servers[currentServer].channels[channel]) {
                return;
            }

            currentChannel = channel;

            renderDiscord();

        });

    });

}


/* =========================================================
   MESSAGE FORM
   ========================================================= */

function setupMessageForm() {

    const form =
        document.getElementById("discord-message-form");

    const input =
        document.getElementById("discord-message-input");

    if (!form || !input) return;


    form.addEventListener("submit", event => {

        event.preventDefault();

        const text = input.value.trim();

        if (!text) return;


        const channel =
            servers[currentServer].channels[currentChannel];

        if (!channel) return;


        const now = new Date();

        const time =
            now.toLocaleTimeString("en-US", {
                hour: "2-digit",
                minute: "2-digit"
            });


        channel.messages.push({
            author: "Hisae",
            avatar: "H",
            time,
            text
        });


        input.value = "";

        renderMessages();

        input.focus();

    });

}


/* =========================================================
   RENDER EVERYTHING
   ========================================================= */

function renderDiscord() {

    const server =
        servers[currentServer];

    if (!server) return;


    renderServer(server);

    renderChannels(server);

    renderMembers(server);

    renderMessages();

}


/* =========================================================
   SERVER
   ========================================================= */

function renderServer(server) {

    const serverName =
        document.getElementById("discord-server-name");

    if (!serverName) return;

    serverName.textContent =
        server.name;

}


/* =========================================================
   CHANNELS
   ========================================================= */

function renderChannels(server) {

    const buttons =
        document.querySelectorAll(
            ".discord-channel[data-channel]"
        );

    buttons.forEach(button => {

        const channel =
            button.dataset.channel;

        const exists =
            server.channels[channel];

        button.style.display =
            exists ? "flex" : "none";

        button.classList.toggle(
            "active",
            channel === currentChannel
        );

    });


    const channel =
        server.channels[currentChannel];

    const channelName =
        document.getElementById("discord-channel-name");

    const topic =
        document.querySelector(".discord-chat-topic");

    const input =
        document.getElementById("discord-message-input");


    if (channelName && channel) {
        channelName.textContent =
            channel.name;
    }


    if (topic && channel) {
        topic.textContent =
            channel.topic;
    }


    if (input && channel) {
        input.placeholder =
            `Message #${channel.name}`;
    }

}


/* =========================================================
   MEMBERS
   ========================================================= */

function renderMembers(server) {

    const list =
        document.getElementById("discord-members-list");

    const count =
        document.getElementById("discord-member-count");

    if (!list) return;


    list.innerHTML = "";


    if (count) {
        count.textContent =
            server.members.length;
    }


    server.members.forEach(member => {

        const element =
            document.createElement("div");

        element.className =
            "discord-member";


        element.innerHTML = `
            <div class="discord-member-avatar">
                ${escapeHTML(member.avatar)}
            </div>

            <div>
                <span class="discord-member-name">
                    ${escapeHTML(member.name)}
                </span>

                <span class="discord-member-status">
                    ${escapeHTML(member.status)}
                </span>
            </div>
        `;


        list.appendChild(element);

    });

}


/* =========================================================
   MESSAGES
   ========================================================= */

function renderMessages() {

    const container =
        document.getElementById("discord-messages");

    if (!container) return;


    const server =
        servers[currentServer];

    const channel =
        server?.channels[currentChannel];


    if (!channel) {
        container.innerHTML = "";
        return;
    }


    container.innerHTML = "";


    if (channel.messages.length === 0) {

        const empty =
            document.createElement("div");

        empty.className =
            "discord-empty";

        empty.textContent =
            `Welcome to #${channel.name} ♡`;

        container.appendChild(empty);

        return;

    }


    channel.messages.forEach(message => {

        const element =
            document.createElement("div");

        element.className =
            "discord-message";


        element.innerHTML = `

            <div class="discord-message-avatar">
                ${escapeHTML(message.avatar)}
            </div>

            <div class="discord-message-content">

                <div class="discord-message-meta">

                    <span class="discord-message-author">
                        ${escapeHTML(message.author)}
                    </span>

                    <span class="discord-message-time">
                        ${escapeHTML(message.time)}
                    </span>

                </div>

                <div class="discord-message-text">
                    ${escapeHTML(message.text)}
                </div>

            </div>

        `;


        container.appendChild(element);

    });


    container.scrollTop =
        container.scrollHeight;

}


/* =========================================================
   SECURITY
   ========================================================= */

function escapeHTML(text) {

    const div =
        document.createElement("div");

    div.textContent =
        text;

    return div.innerHTML;

}