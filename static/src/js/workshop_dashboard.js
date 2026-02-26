/** @odoo-module **/

import { registry } from "@web/core/registry";
import { useService } from "@web/core/utils/hooks";
import { Component, onWillStart, onWillUnmount, useState, useRef, onMounted } from "@odoo/owl";

export class WorkshopDashboard extends Component {
    static template = "custom_mrp.WorkshopDashboard";

    setup() {
        this.orm = useService("orm");
        this.action = useService("action");
        this.canvasRef = useRef("snakeCanvas");
        this.state = useState({
            mos: [],
            stats: {
                waiting: 0,
                ready: 0,
                in_progress: 0,
                quality: 0,
            },
            game: {
                isRunning: false,
                isGameOver: false,
                score: 0,
            }
        });

        this.snake = [];
        this.food = {};
        this.direction = "RIGHT";
        this.gameInterval = null;

        onWillStart(async () => {
            await this._fetchData();
        });

        onMounted(() => {
            this._keydownHandler = this._handleKeydown.bind(this);
            window.addEventListener("keydown", this._keydownHandler);
        });

        onWillUnmount(() => {
            this._stopGame();
            window.removeEventListener("keydown", this._keydownHandler);
        });
    }

    startGame() {
        this.state.game.isRunning = true;
        this.state.game.isGameOver = false;
        this.state.game.score = 0;
        this.snake = [{ x: 10, y: 10 }, { x: 9, y: 10 }, { x: 8, y: 10 }];
        this.direction = "RIGHT";
        this._createFood();

        if (this.gameInterval) clearInterval(this.gameInterval);
        this.gameInterval = setInterval(() => this._gameLoop(), 100);
    }

    _stopGame() {
        if (this.gameInterval) {
            clearInterval(this.gameInterval);
            this.gameInterval = null;
        }
        this.state.game.isRunning = false;
    }

    _createFood() {
        this.food = {
            x: Math.floor(Math.random() * 20),
            y: Math.floor(Math.random() * 20)
        };
    }

    _handleKeydown(e) {
        if (!this.state.game.isRunning) return;
        const key = e.key;
        if ((key === "ArrowUp" || key === "w") && this.direction !== "DOWN") this.direction = "UP";
        else if ((key === "ArrowDown" || key === "s") && this.direction !== "UP") this.direction = "DOWN";
        else if ((key === "ArrowLeft" || key === "a") && this.direction !== "RIGHT") this.direction = "LEFT";
        else if ((key === "ArrowRight" || key === "d") && this.direction !== "LEFT") this.direction = "RIGHT";
    }

    _gameLoop() {
        const head = { ...this.snake[0] };

        if (this.direction === "UP") head.y--;
        if (this.direction === "DOWN") head.y++;
        if (this.direction === "LEFT") head.x--;
        if (this.direction === "RIGHT") head.x++;

        // Collision detection
        if (head.x < 0 || head.x >= 20 || head.y < 0 || head.y >= 20 ||
            this.snake.some(segment => segment.x === head.x && segment.y === head.y)) {
            this.state.game.isGameOver = true;
            this._stopGame();
            return;
        }

        this.snake.unshift(head);

        if (head.x === this.food.x && head.y === this.food.y) {
            this.state.game.score += 10;
            this._createFood();
        } else {
            this.snake.pop();
        }

        this._draw();
    }

    _draw() {
        const canvas = this.canvasRef.el;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        const size = 20;

        // Clear
        ctx.fillStyle = "black";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Food
        ctx.fillStyle = "#f00";
        ctx.shadowBlur = 10;
        ctx.shadowColor = "#f00";
        ctx.fillRect(this.food.x * size, this.food.y * size, size - 2, size - 2);

        // Snake
        ctx.shadowBlur = 5;
        ctx.shadowColor = "#0f0";
        this.snake.forEach((segment, i) => {
            ctx.fillStyle = i === 0 ? "#fff" : "#0f0";
            ctx.fillRect(segment.x * size, segment.y * size, size - 2, size - 2);
        });
        ctx.shadowBlur = 0;
    }

    async _fetchData() {
        const domain = [['state', 'not in', ['done', 'cancel']]];
        const fields = ['name', 'product_id', 'qty_producing', 'dashboard_status', 'date_start'];
        this.state.mos = await this.orm.searchRead('mrp.production', domain, fields);

        this.state.stats = {
            waiting: this.state.mos.filter(m => m.dashboard_status === 'waiting').length,
            ready: this.state.mos.filter(m => m.dashboard_status === 'ready').length,
            in_progress: this.state.mos.filter(m => m.dashboard_status === 'in_progress').length,
            quality: this.state.mos.filter(m => m.dashboard_status === 'quality').length,
        };
    }

    async openMO(moId) {
        this.action.doAction({
            type: 'ir.actions.act_window',
            res_model: 'mrp.production',
            res_id: moId,
            views: [[false, 'form']],
            target: 'current',
        });
    }

    async createMO() {
        this.action.doAction({
            type: 'ir.actions.act_window',
            res_model: 'mrp.production',
            views: [[false, 'form']],
            target: 'new',
        });
    }
}

registry.category("actions").add("workshop_dashboard_tag", WorkshopDashboard);
